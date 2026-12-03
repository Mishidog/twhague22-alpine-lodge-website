import { distances, experiences, site, stayEssentials, tripGuides } from "@/data/site";

function buildLocalTripPlan(userText = "") {
  const query = userText.toLowerCase();
  const lines = [];

  if (/\b(ski|snow|winter|timberline|white grass|board|snowshoe)\b/.test(query)) {
    lines.push("Here is a practical Davis winter ski plan from Alpine Lodge:");
    lines.push(
      "• Downhill: Timberline Mountain (about 20 minutes away) or Canaan Valley Resort (about 15 minutes away). Check lift tickets and rental availability directly with each mountain."
    );
    lines.push(
      "• Nordic & snowshoeing: White Grass Ski Touring Center (about 20 minutes away) for cross-country trails, lessons, and cafe food."
    );
    lines.push(
      "• Nearby rentals: Driftland Ski Shop is about 1/8 mile from Alpine Lodge."
    );
    lines.push(
      "• Evenings: Grab dinner in downtown Davis (~2 minutes) or head to Thomas (~10 minutes) for live music at The Purple Fiddle."
    );
  } else if (/\b(dog|pet|pup|puppy)\b/.test(query)) {
    lines.push("Here is a dog-friendly Davis trip plan using Alpine Lodge as your base:");
    lines.push(
      "• Room setup: Alpine Lodge offers designated pet-friendly rooms. Because availability is limited, select a pet-friendly room type when booking or call 304-259-5245 to confirm current pet terms."
    );
    lines.push(
      "• Outdoor stops: Blackwater Falls State Park (~5 minutes) and nearby Canaan Valley / Monongahela National Forest scenic stops. Confirm current leash and trail rules with each park before arriving."
    );
    lines.push(
      "• Packing tip: Bring towels, a familiar blanket, bags, and water bowls — every room includes a private bath and refrigerator."
    );
  } else if (/\b(rain|rainy|wet|weather|indoor|music|food|eat|thomas|purple fiddle)\b/.test(query)) {
    lines.push("Here is an easy rainy-day & food/music loop from Alpine Lodge:");
    lines.push(
      "• Morning: Slow coffee and breakfast or lunch in downtown Davis (~2 minutes from the lodge)."
    );
    lines.push(
      "• Afternoon: Drive about 10 minutes to Thomas, WV for galleries, shops, cafes, and a check of The Purple Fiddle show calendar."
    );
    lines.push(
      "• Short scenic break: If the rain lightens, Blackwater Falls boardwalk overlooks are only ~5 minutes from Alpine Lodge."
    );
  } else if (/\b(bike|biking|mtb|trail|gravel|singletrack|cycle)\b/.test(query)) {
    lines.push("Here is a mountain biking weekend plan based at Alpine Lodge:");
    lines.push(
      "• Bike shop across the street: Blackwater Bikes is directly across from Alpine Lodge for rentals, parts, repairs, and current trail conditions."
    );
    lines.push(
      "• Riding options: High-elevation singletrack in Blackwater Falls State Park and Canaan backcountry (~5–20 minutes), plus long gravel loops like Camp 70 and Canaan Loop Road."
    );
    lines.push(
      "• Trail note: Download offline maps before heading out since cell service is thin in the backcountry."
    );
  } else if (/\b(crew|work|contractor|shift|weeks|extended|group)\b/.test(query)) {
    lines.push("Here is what helps for a Tucker County work or crew stay at Alpine Lodge:");
    lines.push(
      "• Work-stay essentials: Free Wi-Fi, in-room refrigerator, private bath, flat-screen TV with DirecTV, on-site laundry machines, ice machine, and irons/ironing boards."
    );
    lines.push(
      `• Multi-room bookings: Call ${site.phone} (office hours 3:00pm–8:00pm) with your dates, room count, and expected stay length to discuss group booking options.`
    );
  } else if (/\b(raft|river|nrocks|climb|zip|via ferrata|dolly sods)\b/.test(query)) {
    lines.push("Here is a big adventure day plan using Alpine Lodge in Davis as home base:");
    lines.push(
      "• Dolly Sods Wilderness: Pack layers and offline maps, and check Forest Service road access before choosing a trailhead."
    );
    lines.push(
      "• Guided adventure day trips: NROCKS Via Ferrata (~1 hour scenic drive through Canaan Valley) or Cheat River Outfitters whitewater rafting (~1 hour 15 minutes). Reserve directly with each outfitter in advance."
    );
    lines.push(
      "• Recovery: Come back to Davis for dinner and a straightforward room with private bath, fridge, and Wi-Fi."
    );
  } else {
    lines.push("Here is a straightforward Davis weekend plan from Alpine Lodge:");
    lines.push(
      "• Day 1: Check in at 850 Sawmill Lane (check-in 4:00pm; office open 3:00pm–8:00pm), then grab dinner in downtown Davis (~2 minutes away)."
    );
    lines.push(
      "• Day 2: Start early at Blackwater Falls State Park (~5 minutes), spend the afternoon in Canaan Valley (~15 minutes) or on nearby trails, and head to Thomas (~10 minutes) for dinner or music at The Purple Fiddle."
    );
    lines.push(
      "• Day 3: Take a scenic drive through Canaan Valley or stop at an overlook before heading home."
    );
  }

  lines.push(
    `\nCheck live room availability and current rates directly at ${site.bookingUrl} — or call ${site.phone} with arrival, pet, or group questions.`
  );
  return lines.join("\n");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid request payload. Please try sending your question again." },
      { status: 400 }
    );
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const cleanMessages = rawMessages
    .filter(
      (message) =>
        message &&
        typeof message.content === "string" &&
        message.content.trim().length > 0
    )
    .slice(-8)
    .map((message) => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: message.content.trim().slice(0, 1200)
    }));

  const lastUserMessage =
    [...cleanMessages].reverse().find((message) => message.role === "user")?.content || "";

  const key = process.env.OPENAI_API_KEY;

  if (!key) {
    return Response.json({
      reply: buildLocalTripPlan(lastUserMessage),
      mode: "local"
    });
  }

  const source = {
    bookingUrl: site.bookingUrl,
    phone: site.phone,
    lodge: {
      name: site.name,
      address: site.address,
      stayEssentials,
      amenities: [
        "private bathroom",
        "refrigerator",
        "flat-screen TV",
        "Wi-Fi",
        "DirecTV",
        "laundry machines",
        "ice machine",
        "designated pet-friendly rooms"
      ]
    },
    distances,
    experiences: experiences.map(({ title, distance, budget, season, bestFor, officialLink }) => ({
      title,
      distance,
      budget,
      season,
      bestFor,
      officialLink
    })),
    guides: tripGuides.map(({ title, description }) => ({ title, description }))
  };

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "gpt-5.4-mini",
        max_output_tokens: 600,
        input: [
          {
            role: "system",
            content:
              "You are Alpine Lodge's Davis, WV trip planner. Recommend practical, value-minded itineraries using only the provided source facts. Do not invent hours, prices, trail conditions, weather, pet fees, or live room availability. Point guests to official operators for changing details. Always include Alpine Lodge as the Davis room for the trip and end with the direct booking URL."
          },
          {
            role: "user",
            content: `Source facts: ${JSON.stringify(source)}`
          },
          ...cleanMessages
        ]
      })
    });

    if (!response.ok) {
      return Response.json(
        {
          error: "Live AI planning is temporarily unavailable. Here is a grounded Davis plan based on your question:",
          reply: buildLocalTripPlan(lastUserMessage),
          mode: "fallback"
        },
        { status: 503 }
      );
    }

    const data = await response.json();
    const reply =
      data.output_text ||
      data.output
        ?.flatMap((item) => item.content || [])
        ?.map((part) => part.text)
        ?.filter(Boolean)
        ?.join("\n") ||
      buildLocalTripPlan(lastUserMessage);

    return Response.json({ reply, mode: "ai" });
  } catch {
    return Response.json(
      {
        error: "Could not reach the live planner right now. Here is a quick Davis plan to get you started:",
        reply: buildLocalTripPlan(lastUserMessage),
        mode: "fallback"
      },
      { status: 503 }
    );
  }
}
