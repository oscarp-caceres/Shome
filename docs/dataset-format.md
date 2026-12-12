# Dataset format

Shome exports one worksheet, `SmartHome_Dataset`, in an XLSX file named
`smarthome_dataset_<timestamp>.xlsx`. Each row is a discrete event and each column is an
attribute, so the file can be loaded directly into data analysis and machine learning tools
(for example, `pandas.read_excel`).

## When a row is recorded

A new row is added when

- the session starts, or a scenario is reset,
- the user interacts with a device (with the keyboard or the side panel),
- the avatar moves into another room, or
- the inferred activity or its confidence changes while time passes (checked every second).

## Columns

The dataset has 60 columns, namely 3 descriptive columns followed by 57 device columns in
the order listed below.

| # | Column | Description |
|---|---|---|
| 1 | `timestamp` | Local date and time, formatted `YYYY-MM-DD HH_MM_SS` |
| 2 | `activity` | Inferred activity label (see [activity-rules.md](activity-rules.md)) |
| 3 | `confidence` | `high`, `medium` or `low` |
| 4–60 | device identifiers | Binary device state, `1` = active, `0` = inactive |

A device is coded as `1` when its state is `on`, `open`, `occupied` or `watered`, and as `0`
otherwise.

## Device catalogue

| Column | Identifier | Room | Interface label | States | Initial state |
|---|---|---|---|---|---|
| 4 | `light_entrance` | Entrance | Entrance Light | `on` / `off` | `off` |
| 5 | `main_door` | Entrance | Main Door | `open` / `closed` | `closed` |
| 6 | `sensor_entrance` | Entrance | Entrance Sensor | `on` / `off` | `off` |
| 7 | `plant1` | Entrance | Plant 1 | `watered` / `dry` | `dry` |
| 8 | `plant2` | Entrance | Plant 2 | `watered` / `dry` | `dry` |
| 9 | `light_kitchen` | Kitchen | Kitchen Light | `on` / `off` | `off` |
| 10 | `blind_kitchen` | Kitchen | Kitchen Blind | `open` / `closed` | `closed` |
| 11 | `fridge` | Kitchen | Fridge | `on` / `off` | `on` |
| 12 | `stove` | Kitchen | Stove | `on` / `off` | `off` |
| 13 | `oven` | Kitchen | Oven | `on` / `off` | `off` |
| 14 | `microwave` | Kitchen | Microwave | `on` / `off` | `off` |
| 15 | `sink` | Kitchen | Sink | `on` / `off` | `off` |
| 16 | `blender` | Kitchen | Blender | `on` / `off` | `off` |
| 17 | `sensor_gas` | Kitchen | Gas S. | `on` / `off` | `off` |
| 18 | `light_office` | Office | Office Light | `on` / `off` | `off` |
| 19 | `computer` | Office | Laptop | `on` / `off` | `off` |
| 20 | `blind_office` | Office | Office Blind | `open` / `closed` | `off` |
| 21 | `printer` | Office | Printer | `on` / `off` | `off` |
| 22 | `speaker_office` | Office | Office Spk. | `on` / `off` | `off` |
| 23 | `light_living` | Living room | Living Light | `on` / `off` | `on` |
| 24 | `tv` | Living room | TV | `on` / `off` | `off` |
| 25 | `thermostat` | Living room | Thermostat | `on` / `off` | `on` |
| 26 | `sofa` | Living room | Sofa | `occupied` / `free` | `free` |
| 27 | `dining_table` | Living room | Dining Table | `occupied` / `free` | `free` |
| 28 | `ac_living` | Living room | Air Cond. | `on` / `off` | `off` |
| 29 | `blind_living` | Living room | Living Blind | `open` / `closed` | `closed` |
| 30 | `speaker_living` | Living room | Speaker | `on` / `off` | `off` |
| 31 | `motion_sensor` | Living room | Motion S. | `on` / `off` | `off` |
| 32 | `sofa_left` | Living room | Sofa L. | `occupied` / `free` | `free` |
| 33 | `sofa_right` | Living room | Sofa R. | `occupied` / `free` | `free` |
| 34 | `coffee_table` | Living room | Coffee Table | `occupied` / `free` | `free` |
| 35 | `armchair` | Living room | Armchair | `occupied` / `free` | `free` |
| 36 | `bookshelf` | Living room | Bookshelf | `occupied` / `free` | `off` |
| 37 | `floor_lamp` | Living room | Floor Lamp | `on` / `off` | `off` |
| 38 | `light_laundry` | Laundry room | Laundry Light | `on` / `off` | `off` |
| 39 | `washer` | Laundry room | Washer | `on` / `off` | `off` |
| 40 | `dryer` | Laundry room | Dryer | `on` / `off` | `off` |
| 41 | `humidity_sensor` | Laundry room | Humidity S. | `on` / `off` | `off` |
| 42 | `blind_laundry1` | Laundry room | Laundry Blind 1 | `open` / `closed` | `closed` |
| 43 | `blind_laundry2` | Laundry room | Laundry Blind 2 | `open` / `closed` | `closed` |
| 44 | `speaker_laundry` | Laundry room | Laundry Spk. | `on` / `off` | `off` |
| 45 | `irrigation_sensor` | Laundry room | Irrigation S. | `on` / `off` | `off` |
| 46 | `plant3` | Laundry room | Plant 3 | `watered` / `dry` | `dry` |
| 47 | `plant4` | Laundry room | Plant 4 | `watered` / `dry` | `dry` |
| 48 | `plant5` | Laundry room | Plant 5 | `watered` / `dry` | `dry` |
| 49 | `light_bedroom` | Bedroom | Bedroom Light | `on` / `off` | `off` |
| 50 | `mirror_bedroom` | Bedroom | Mirror | `on` / `off` | `off` |
| 51 | `bed_sensor` | Bedroom | Bed Sensor | `on` / `off` | `off` |
| 52 | `blind_bedroom` | Bedroom | Bedroom Blind | `open` / `closed` | `closed` |
| 53 | `bedside_lamp` | Bedroom | Bedside Lamp | `on` / `off` | `off` |
| 54 | `ac_bedroom` | Bedroom | Air Cond. | `on` / `off` | `off` |
| 55 | `light_bathroom` | Bathroom | Bath Light | `on` / `off` | `off` |
| 56 | `blind_bathroom` | Bathroom | Bath Blind | `open` / `closed` | `closed` |
| 57 | `shower` | Bathroom | Shower | `on` / `off` | `off` |
| 58 | `toilet` | Bathroom | Toilet | `on` / `off` | `off` |
| 59 | `washbasin` | Bathroom | Washbasin | `on` / `off` | `off` |
| 60 | `smart_mirror` | Bathroom | Bath Mirror | `on` / `off` | `off` |

The fridge, the living-room light and the thermostat start switched on. All other devices
start inactive.
