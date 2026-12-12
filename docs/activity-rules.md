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
activity. When no rule is satisfied, the activity is `indeterminado` (undetermined) with low
confidence. Because duration-based activities can be confirmed without further interaction,
the inference is re-evaluated every second and a new row is logged whenever the activity or
its confidence changes.

## Minimum durations

| Device | Identifier | Minimum duration (simulated minutes) |
|---|---|---|
| Computer | `portatil` | 15 |
| Bed sensor | `sensor_cama` | 30 |
| TV | `tv_sala` | 10 |
| Stove | `estufa` | 5 |
| Oven | `horno` | 5 |
| Floor lamp | `lampara_pie` | 5 |
| Bedside lamp | `lamparita` | 5 |
| Shower | `ducha` | 3 |
| Microwave | `microondas` | 1 |

"Lasted" in the tables below means that the device is active and has reached its minimum
duration.

## Rules by room

### Office

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Computer on, lasted, avatar near the computer | `trabajar` | Work | high |
| Computer on, lasted, avatar away from it | `indeterminado` | Undetermined | low |
| Computer on, not yet lasted | `uso_breve_ordenador` | Brief computer use | low |
| Printer on | `imprimir` | Print | medium |

### Bedroom

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Bed sensor lasted, night, bedside lamp off | `dormir` | Sleep | high |
| Bed sensor lasted, night, bedside lamp on | `leer_noche` | Read at night | medium |
| Bed sensor lasted, daytime | `siesta` | Nap | medium |
| Bed sensor on, not yet lasted | `descansar_hab` | Rest in the bedroom | low |
| Bedside lamp lasted, from 22:00 | `leer_noche` | Read at night | medium |
| Bedside lamp on, before 09:00 | `despertar` | Wake up | medium |
| Mirror on | `arreglarse` | Get ready | medium |

### Bathroom

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Shower lasted | `ducharse` | Have a shower | high |
| Shower on, not yet lasted | `indeterminado` | Undetermined | low |
| Washbasin on | `lavarse_manos` | Wash hands | medium |
| Smart mirror on | `aseo_personal` | Personal grooming | medium |

### Kitchen

The fridge is always on, so it is not used as evidence.

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Stove or oven lasted | `cocinar` | Cook | high |
| Stove or oven on, not yet lasted | `preparar_cocina` | Prepare to cook | low |
| Microwave on | `calentar_comida` | Heat food | medium |
| Blender on | `preparar_bebida` | Prepare a drink | medium |
| Sink on | `lavar_vajilla` | Wash dishes | medium |

### Living room

A person is considered *seated* if the sofa, the left sofa, the right sofa or the armchair
is occupied.

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| TV lasted and seated | `ver_tv` | Watch TV | high |
| TV lasted, not seated | `ver_tv` | Watch TV | medium |
| TV on, not yet lasted | `indeterminado` | Undetermined | low |
| Floor lamp lasted and seated | `leer` | Read | high |
| Dining table occupied, 06:00–09:59 | `desayunar` | Breakfast | medium |
| Dining table occupied, 12:00–14:59 | `almorzar` | Lunch | medium |
| Dining table occupied, 19:00–22:59 | `cenar` | Dinner | medium |
| Dining table occupied, other times | `comer` | Eat | low |
| Seated | `descansar` | Rest | medium |
| Speaker on | `escuchar_musica` | Listen to music | medium |

### Laundry room

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Washing machine on | `lavar_ropa` | Do the laundry | high |
| Dryer on | `secar_ropa` | Dry clothes | high |
| Irrigation sensor on | `regar_plantas` | Water the plants | high |

Switching the irrigation sensor on also marks the five plants as watered (`regada`), and
switching it off marks them as dry (`seca`).

### Entrance

| Condition | Activity label | Meaning | Confidence |
|---|---|---|---|
| Main door open | `llegando_saliendo` | Arriving or leaving | medium |

## Confidence labels

| Label | Meaning |
|---|---|
| `alta` | High |
| `media` | Medium |
| `baja` | Low |

## Devices not used for inference

Lights, blinds, the thermostat, the air conditioners, motion, gas and humidity sensors,
speakers other than the living-room speaker, the bookshelf, the coffee table and the
toilet are logged in the dataset but are not used by any rule.
