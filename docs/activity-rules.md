# Activity inference rules

Shome infers activities with a deterministic, rule-based engine implemented in the
`inferActivity()` function of `index.html`. This document describes the rules exactly as
they are implemented.

## Evidence used by the rules

Each rule combines several types of contextual evidence rather than mapping one device to
one activity.

1. **Location.** Only the rules of the room where the avatar is located are evaluated. For
   devices that require physical presence (the computer), the avatar must also be within
   1.5 times the interaction radius of the device (75 px).
2. **Duration.** A device must have been active for a minimum number of simulated minutes
   (one real second equals one simulated minute).
3. **Time of day.** Taken from the computer clock. *Night* is defined as 22:00–06:59.
4. **Co-occurring states.** For example, an occupied seat while the TV is on, or the bedside
   lamp off while the bed sensor is active.

Rules are evaluated in the order listed below, and the first satisfied rule determines the
activity. When no rule is satisfied, the activity is `undetermined` with low
confidence. Because duration-based activities can be confirmed without further interaction,
the inference is re-evaluated every second and a new row is logged whenever the activity or
its confidence changes.

## Minimum durations

| Device | Identifier | Minimum duration (simulated minutes) |
|---|---|---|
| Computer | `computer` | 15 |
| Bed sensor | `bed_sensor` | 30 |
| TV | `tv` | 10 |
| Stove | `stove` | 5 |
| Oven | `oven` | 5 |
| Floor lamp | `floor_lamp` | 5 |
| Bedside lamp | `bedside_lamp` | 5 |
| Shower | `shower` | 3 |
| Microwave | `microwave` | 1 |

"Lasted" in the tables below means that the device is active and has reached its minimum
duration.

## Rules by room

### Office

| Condition | Activity label | Confidence |
|---|---|---|
| Computer on, lasted, avatar near the computer | `work` | high |
| Computer on, lasted, avatar away from it | `undetermined` | low |
| Computer on, not yet lasted | `brief_computer_use` | low |
| Printer on | `print` | medium |

### Bedroom

| Condition | Activity label | Confidence |
|---|---|---|
| Bed sensor lasted, night, bedside lamp off | `sleep` | high |
| Bed sensor lasted, night, bedside lamp on | `read_at_night` | medium |
| Bed sensor lasted, daytime | `nap` | medium |
| Bed sensor on, not yet lasted | `rest_in_bedroom` | low |
| Bedside lamp lasted, from 22:00 | `read_at_night` | medium |
| Bedside lamp on, before 09:00 | `wake_up` | medium |
| Mirror on | `get_ready` | medium |

### Bathroom

| Condition | Activity label | Confidence |
|---|---|---|
| Shower lasted | `have_shower` | high |
| Shower on, not yet lasted | `undetermined` | low |
| Washbasin on | `wash_hands` | medium |
| Smart mirror on | `personal_grooming` | medium |

### Kitchen

The fridge is always on, so it is not used as evidence.

| Condition | Activity label | Confidence |
|---|---|---|
| Stove or oven lasted | `cook` | high |
| Stove or oven on, not yet lasted | `prepare_to_cook` | low |
| Microwave on | `heat_food` | medium |
| Blender on | `prepare_drink` | medium |
| Sink on | `wash_dishes` | medium |

### Living room

A person is considered *seated* if the sofa, the left sofa, the right sofa or the armchair
is occupied.

| Condition | Activity label | Confidence |
|---|---|---|
| TV lasted and seated | `watch_tv` | high |
| TV lasted, not seated | `watch_tv` | medium |
| TV on, not yet lasted | `undetermined` | low |
| Floor lamp lasted and seated | `read` | high |
| Dining table occupied, 06:00–09:59 | `breakfast` | medium |
| Dining table occupied, 12:00–14:59 | `lunch` | medium |
| Dining table occupied, 19:00–22:59 | `dinner` | medium |
| Dining table occupied, other times | `eat` | low |
| Seated | `rest` | medium |
| Speaker on | `listen_to_music` | medium |

### Laundry room

| Condition | Activity label | Confidence |
|---|---|---|
| Washing machine on | `do_laundry` | high |
| Dryer on | `dry_clothes` | high |
| Irrigation sensor on | `water_plants` | high |

Switching the irrigation sensor on also marks the five plants as watered (`watered`), and
switching it off marks them as dry (`dry`).

### Entrance

| Condition | Activity label | Confidence |
|---|---|---|
| Main door open | `arriving_leaving` | medium |

## Confidence labels

| Label | Meaning |
|---|---|
| `high` | High |
| `medium` | Medium |
| `low` | Low |

## Devices not used for inference

Lights, blinds, the thermostat, the air conditioners, motion, gas and humidity sensors,
speakers other than the living-room speaker, the bookshelf, the coffee table and the
toilet are logged in the dataset but are not used by any rule.
