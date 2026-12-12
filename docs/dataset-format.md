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
| 3 | `confidence` | `alta` (high), `media` (medium) or `baja` (low) |
| 4–60 | device identifiers | Binary device state, `1` = active, `0` = inactive |

A device is coded as `1` when its state is `on`, `open`, `ocupado` (occupied) or `regada`
(watered), and as `0` otherwise.

## Device catalogue

The interface labels are in Spanish, as shown in the simulator.

| Column | Identifier | Room | Device | Interface label | States | Initial state |
|---|---|---|---|---|---|---|
| 4 | `luz_entrada` | Entrance | Entrance light | Luz Entrada | `on` / `off` | `off` |
| 5 | `puerta_prin` | Entrance | Main door | Puerta Principal | `open` / `closed` | `closed` |
| 6 | `sensor_ent` | Entrance | Entrance sensor | Sensor Entrada | `on` / `off` | `off` |
| 7 | `planta1` | Entrance | Plant 1 | Planta 1 | `regada` (watered) / `seca` (dry) | `seca` |
| 8 | `planta2` | Entrance | Plant 2 | Planta 2 | `regada` (watered) / `seca` (dry) | `seca` |
| 9 | `luz_cocina` | Kitchen | Kitchen light | Luz Cocina | `on` / `off` | `off` |
| 10 | `persiana_coc` | Kitchen | Kitchen blind | Persiana Cocina | `open` / `closed` | `closed` |
| 11 | `nevera` | Kitchen | Fridge | Nevera | `on` / `off` | `on` |
| 12 | `estufa` | Kitchen | Stove | Estufa | `on` / `off` | `off` |
| 13 | `horno` | Kitchen | Oven | Horno | `on` / `off` | `off` |
| 14 | `microondas` | Kitchen | Microwave | Microondas | `on` / `off` | `off` |
| 15 | `fregadero` | Kitchen | Sink | Fregadero | `on` / `off` | `off` |
| 16 | `batidora` | Kitchen | Blender | Batidora | `on` / `off` | `off` |
| 17 | `sensor_gas` | Kitchen | Gas sensor | S. Gas | `on` / `off` | `off` |
| 18 | `luz_oficina` | Office | Office light | Luz Oficina | `on` / `off` | `off` |
| 19 | `portatil` | Office | Computer (laptop) | Portátil | `on` / `off` | `off` |
| 20 | `persiana_ofc` | Office | Office blind | Persiana Ofic. | `open` / `closed` | `off` |
| 21 | `impresora` | Office | Printer | Impresora | `on` / `off` | `off` |
| 22 | `altavoz_ofc` | Office | Office speaker | Altavoz Ofic. | `on` / `off` | `off` |
| 23 | `luz_sala` | Living room | Living-room light | Luz Sala | `on` / `off` | `on` |
| 24 | `tv_sala` | Living room | TV | TV | `on` / `off` | `off` |
| 25 | `termostato` | Living room | Thermostat | Termostato | `on` / `off` | `on` |
| 26 | `sofa` | Living room | Sofa | Sofá | `ocupado` (occupied) / `libre` (free) | `libre` |
| 27 | `mesa_comedor` | Living room | Dining table | Mesa Comedor | `ocupado` (occupied) / `libre` (free) | `libre` |
| 28 | `aire_sala` | Living room | Living-room air conditioner | Aire Acond. | `on` / `off` | `off` |
| 29 | `persiana_sal` | Living room | Living-room blind | Persiana S. | `open` / `closed` | `closed` |
| 30 | `altavoz` | Living room | Living-room speaker | Altavoz | `on` / `off` | `off` |
| 31 | `sensor_sala` | Living room | Motion sensor | Sensor Mov. | `on` / `off` | `off` |
| 32 | `sofa_izq` | Living room | Left sofa | Sofá Izq. | `ocupado` (occupied) / `libre` (free) | `libre` |
| 33 | `sofa_der` | Living room | Right sofa | Sofá Der. | `ocupado` (occupied) / `libre` (free) | `libre` |
| 34 | `mesita_ctro` | Living room | Coffee table | Mesita Centro | `ocupado` (occupied) / `libre` (free) | `libre` |
| 35 | `sillon` | Living room | Armchair | Sillón | `ocupado` (occupied) / `libre` (free) | `libre` |
| 36 | `libreria` | Living room | Bookshelf | Librería | `ocupado` (occupied) / `libre` (free) | `off` |
| 37 | `lampara_pie` | Living room | Floor lamp | Lámpara Pie | `on` / `off` | `off` |
| 38 | `luz_lavan` | Laundry room | Laundry light | Luz Lavandería | `on` / `off` | `off` |
| 39 | `lavadora` | Laundry room | Washing machine | Lavadora | `on` / `off` | `off` |
| 40 | `secadora` | Laundry room | Dryer | Secadora | `on` / `off` | `off` |
| 41 | `sensor_hum` | Laundry room | Humidity sensor | Sensor Humedad | `on` / `off` | `off` |
| 42 | `persiana_lav1` | Laundry room | Laundry blind 1 | Persiana Lav 1. | `open` / `closed` | `closed` |
| 43 | `persiana_lav2` | Laundry room | Laundry blind 2 | Persiana Lav 2. | `open` / `closed` | `closed` |
| 44 | `altavoz_lav` | Laundry room | Laundry speaker | Altavoz Lav. | `on` / `off` | `off` |
| 45 | `sensor_riego` | Laundry room | Irrigation sensor | Sensor Riego | `on` / `off` | `off` |
| 46 | `planta3` | Laundry room | Plant 3 | Planta 3 | `regada` (watered) / `seca` (dry) | `seca` |
| 47 | `planta4` | Laundry room | Plant 4 | Planta 4 | `regada` (watered) / `seca` (dry) | `seca` |
| 48 | `planta5` | Laundry room | Plant 5 | Planta 5 | `regada` (watered) / `seca` (dry) | `seca` |
| 49 | `luz_habit` | Bedroom | Bedroom light | Luz Habitación | `on` / `off` | `off` |
| 50 | `espejo_hab` | Bedroom | Bedroom mirror | Espejo | `on` / `off` | `off` |
| 51 | `sensor_cama` | Bedroom | Bed sensor | Sensor Cama | `on` / `off` | `off` |
| 52 | `persiana_hab` | Bedroom | Bedroom blind | Persiana Hab. | `open` / `closed` | `closed` |
| 53 | `lamparita` | Bedroom | Bedside lamp | Lamparita | `on` / `off` | `off` |
| 54 | `aire_acond` | Bedroom | Bedroom air conditioner | Aire Acond. | `on` / `off` | `off` |
| 55 | `luz_bano` | Bathroom | Bathroom light | Luz B. | `on` / `off` | `off` |
| 56 | `persiana_ban` | Bathroom | Bathroom blind | Persiana B. | `open` / `closed` | `closed` |
| 57 | `ducha` | Bathroom | Shower | Ducha | `on` / `off` | `off` |
| 58 | `inodoro` | Bathroom | Toilet | Inodoro | `on` / `off` | `off` |
| 59 | `lavabo` | Bathroom | Washbasin | Lavabo | `on` / `off` | `off` |
| 60 | `espejo_smart` | Bathroom | Smart mirror (bathroom) | Espejo B. | `on` / `off` | `off` |

The fridge, the living-room light and the thermostat start switched on. All other devices
start inactive.
