# Location Sharing

> **Where:** Home → **Smart Tools & AI** → **Location Sharing** ("Share your current address, GPS coordinates, or map link")
>
> **Free or Pro:** Free
>
> **Needs:** the Location permission

Type `/loc` or "my location" and share where you are as an address, coordinates or a Google Maps link. Or open a map in the keyboard and pick any place.

**Off by default.** Turn it on first.

---

## Turn it on

1. Open **Smart Tools & AI** → **Location Sharing**.
2. Turn on **Inline Location Trigger**.
3. If Kybrd does not have location access yet, it asks: "Kybrd needs location permission to use the Location action. Please grant the permission to enable it." Tap **Grant Permission** and allow it.

While the permission is missing, the subtitle says "Permission required · Location access is not granted".

---

## How to use it while typing

1. Type a location word: `location`, `loc`, `/loc`, `@loc`, `my location` or `where am i`.
2. A location chip appears in the suggestion strip with your current place.
3. Tap it. Kybrd inserts your location in the format you chose (see **Location Variable**).

---

## The Location panel on the keyboard

Open the **Location** tool from the tools menu.

1. A map opens on your current position. A pin marks the center.
2. Move the map to put the pin on another place. The panel shows **Locating address…** and then the address.
3. Tap a format to insert it and close the panel:

| Button | What it inserts |
|---|---|
| **Linked** | The address with a Google Maps link. |
| **Maps Link** | Only the Google Maps link. |
| **Markdown** | A link written as `[Place](link)`. |
| **Street** | The street address. |
| **Full Address** | The full address. |
| **Coordinates** | Latitude and longitude, like `30.04442, 31.23571`. |

- The **Send Location** button inserts the linked address.
- **Map Layers** switches the map style: OpenFreeMap Bright, OpenFreeMap Liberty, OpenFreeMap Dark, OpenFreeMap Positron, or Esri Satellite.
- **Re-center GPS** goes back to where you are. If GPS is off you see "Please enable GPS to locate your position" ("GPS Disabled - Tap to Enable").
- Without permission the panel says "Kybrd needs access to your location so that you can share it with your friends." with **Grant Permission** and **Decline**.

---

## Settings

### Status

| Setting | What it does | Default |
|---|---|---|
| **Inline Location Trigger** | Turns location from typing on or off. On: "Active · Inserts location upon typing trigger". | Off |

### Location Format

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Location Variable** | "Select what location information to expand." | Street Name | Street Name, Full Address, City, State, ZIP / Postal Code, GPS Coordinates, Google Maps Link |

### Location Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Location Trigger Keywords** | "Words that trigger location insertion while typing." | location, loc, /loc, @loc, my location, where am i |
| **Execution Mode** | "How location is inserted when matched." Dynamic Action Key turns Enter into a Location button. See [Execution modes](date-and-time.md#execution-modes). | Tap Chip Only |
| **Suggestion Strip Location Chip** | "Show current location and map link chip in the suggestion strip." | On |

### Voice Commands · Experimental

Double-tap the mic and say "share my location". Free. See [Voice commands](../typing-input/voice-typing.md#voice-commands).

