# Shome: A simulator for smart home environments

Shome is a lightweight, two-dimensional, web-based simulator of a smart home. A user
controls a resident avatar, moves through seven interconnected rooms and interacts
with 57 sensors and devices. A rule-based inference engine automatically recognises
the activity being performed, and every event is logged with its timestamp, inferred
activity, confidence level and the binary state of every device. The resulting
dataset is exported as an XLSX file (one row per event, one column per attribute),
ready for machine learning workflows.

Shome is written in plain **HTML5, CSS3 and JavaScript** (Canvas API). It runs directly
in a desktop web browser and **requires no installation, server or build step**.

**Live demo:** https://oscarp-caceres.github.io/Shome/ *(available once GitHub Pages is enabled)*

![Shome interface](docs/img/shome-interface.png)

---

## Features

- **Virtual home with seven rooms**: entrance, kitchen, office, living room, laundry room,
  bedroom and bathroom, with collision detection and doorways between rooms.
- **57 interactive sensors and devices** (lights, blinds, TV, computer, stove, oven,
  microwave, washing machine, dryer, bed sensor, shower, mirrors, irrigation sensor,
  seats, thermostat, air conditioners, among others).
- **Automatic activity recognition** with contextual rules that combine the user's room,
  proximity to the device, how long the device has been active, the time of day and
  co-occurring device states. Each activity carries a **high, medium or low confidence**
  label, and `undetermined` is returned when the evidence is insufficient.
- **Runtime side panel** with nearby devices, all devices, the detected activity and the
  live event log.
- **Virtual weather station** (temperature, humidity, wind and conditions).
- **Dataset export** as XLSX by local download or by e-mail.
- **Scenario reset** without reloading the page, to record several scenarios in a row.

## Quick start

**Option 1, online (no installation).** Open the live demo link above.

**Option 2, local.**

1. Download this repository (**Code → Download ZIP**) and unzip it, or clone it:
   ```bash
   git clone https://github.com/oscarp-caceres/Shome.git
   ```
2. Open `index.html` in a recent desktop browser (Chrome, Edge, Firefox or Safari).

An internet connection is needed only to load the SheetJS library from its CDN, which is
used to write the XLSX file.

## How to use

1. Type a name for the resident, choose the character (male or female) and press
   **Enter the home**.
2. Move with **W A S D** or the **arrow keys**.
3. Interact with the nearest device with **E** or **M**, or click a device in the side panel.
   Each interaction toggles its state (on/off, open/closed, occupied/free, watered/dry).
4. Watch the detected activity and the event log in the side panel. Duration-based
   activities (for example, working or sleeping) are confirmed as simulated time passes.
5. Export the dataset with **Download log (.xlsx)** (local download) or
   **Send dataset by e-mail** (e-mail delivery). After exporting, Shome offers to reset
   the scenario so that a new one can be recorded.

**Time scale.** One real second corresponds to one simulated minute (`TIME_SCALE = 60`).
The time of day used by the rules (for example, to distinguish breakfast, lunch and dinner)
is taken from the computer clock.

## Dataset format

Each row is a discrete event (an interaction, a room change or a change in the inferred
activity). The columns are

| Column | Description |
|---|---|
| `timestamp` | Local time of the event, formatted `YYYY-MM-DD HH_MM_SS` |
| `activity` | Inferred activity label (see [docs/activity-rules.md](docs/activity-rules.md)) |
| `confidence` | `high`, `medium` or `low` |
| 57 device columns | `1` if the device is active (on, open, occupied or watered), otherwise `0` |

The full list of device identifiers, rooms and states is in
[docs/dataset-format.md](docs/dataset-format.md).

## Activity recognition

Rules are evaluated by priority within the room where the avatar is located, and the most
specific satisfied rule determines the activity. Devices that do not provide reliable
evidence of an activity (lights, blinds, thermostat, air conditioners) are logged but not
used for inference. The complete rule set, the minimum durations and the confidence levels
are documented in [docs/activity-rules.md](docs/activity-rules.md).

## E-mail export

The e-mail button works in two modes, configured by two constants near the middle of
`index.html`.

```js
const RECIPIENT = 'your.address@example.com';
const GAS_URL   = 'https://script.google.com/macros/s/.../exec';
```

- **Mode A (no configuration).** If `GAS_URL` is empty, Shome downloads the XLSX file and
  opens a pre-filled Gmail message addressed to `RECIPIENT`, so that the user only has to
  attach the file and press Send.
- **Mode B (automatic).** If `GAS_URL` points to a Google Apps Script web app, the file is
  sent automatically as a real attachment. An example script and setup instructions are in
  [tools/apps-script/](tools/apps-script/).

## Repository structure

```
Shome/
├── index.html                  The complete simulator (HTML, CSS and JavaScript)
├── docs/
│   ├── img/                     Screenshot used in this README
│   ├── activity-rules.md        Inference rules, durations and confidence levels
│   └── dataset-format.md        Dataset columns and device catalogue
├── tools/apps-script/
│   ├── Code.gs                  Example Google Apps Script for automatic e-mail export
│   └── README.md                How to deploy it
├── CITATION.cff                 How to cite Shome
└── LICENSE                      GNU General Public License v3.0
```

## Requirements

- A recent desktop web browser with JavaScript enabled.
- Keyboard input (the simulator is designed for desktop use).
- Internet access to load SheetJS (`xlsx` 0.18.5) from cdnjs for the XLSX export.

## Limitations

The current version uses a deterministic rule-based inference engine, models devices with
binary states and supports a single resident in desktop environments. Future versions are
planned to integrate machine learning models and large language models, multi-resident
scenarios, continuous state variables and sensor failures.

## Citation

If you use Shome in your research, please cite the software article (details in
[CITATION.cff](CITATION.cff)).

> Peña-Cáceres O, Gaspar A, Gil M, Albert M. Shome: A simulator for smart home
> environments. SoftwareX (submitted).

## Acknowledgements

This work was supported by the Generalitat Valenciana with TENTACLE under the project
CIAICO/2023/089.

## License

Shome is free software distributed under the **GNU General Public License v3.0**.
See [LICENSE](LICENSE).

## Contact

Oscar Peña-Cáceres, oscarpcaceres@gmail.com. Bug reports and suggestions are welcome
through the GitHub issues of this repository.
