# Ice Condenser Containment — interactive cutaway

**Open it in your browser: <https://dionnedeh.github.io/IC/>**

> **For fun and for education only.** This is not an established or authoritative information source, and it must not be used for engineering, safety, operational or regulatory purposes. Every effort has been made to keep it accurate and to trace its figures to the public documents listed under [References](#references), but it is a simplified, representative model of no specific plant, the figures vary from unit to unit, and it may contain mistakes. Where accuracy matters, go to the sources.

An interactive 3D model of a nuclear power plant **ice condenser containment**, built to explain how it works. The ice condenser itself is in the foreground: the ice bed and its baskets, the lower inlet doors, the decks above, and the refrigeration equipment that keeps it frozen. You can orbit it, click any part to find out what it is, peel the building apart layer by layer, and play through what happens when a coolant pipe breaks. Behind the model is a handbook of thirteen illustrated chapters, with its statements linked to the public documents they came from, to the exact page where the document is a PDF.

![The opening view: a cutaway of the containment with the ice bed exposed](screenshots/01-hero.png)

It is plain static files: no build step, no dependencies, no downloaded assets. Every surface is generated from code when the page loads.

## The whole plant

**Whole plant**, at the top of the page, opens a second cutaway: <https://dionnedeh.github.io/IC/plant/>. It covers the power station that the ice condenser belongs to, in the same way and in as much detail. It has 22 tour stops, 107 parts to identify, 13 layers and a handbook of 13 chapters, from the fuel and the reactor through the turbines, the generator and the switchyard to the cooling tower, the river, the control room, the emergency diesels, the fuel pool and the dry casks. Thirteen of the stops can be set in motion, and two more play through a sequence: what happens when the plant loses the grid, and the way of one fuel assembly from the core to storage. **Ice condenser** at the top of that page leads back here.

[![The whole plant, cut open along the front](screenshots/plant-01-overview.png)](https://dionnedeh.github.io/IC/plant/)

It is described in [plant/README.md](plant/README.md), with what is simplified in it, what was checked, and its own list of 205 sources. The rest of this file is about the ice condenser page and the code that both share.

## Run it

The quickest way is the hosted copy at <https://dionnedeh.github.io/IC/>, which GitHub Pages serves from the `main` branch of this repository. To run your own copy:

The page uses JavaScript modules, so it has to be served over http. Opening `index.html` straight from disk shows an explanatory message instead. From this repository's root, any static server works:

```
python -m http.server 8000
```

Then open <http://localhost:8000/>, or <http://localhost:8000/plant/> for the whole plant.

It needs a browser with WebGL 2 (current Chrome, Edge, Firefox or Safari). Nothing is fetched from the network at run time; the reference links leave the page only when you click one.

### Check the sources

Every time the page is opened it first shows the advisory above on a card, which has to be dismissed before the model can be used. It is not remembered, so it comes back on the next visit.

**Sources**, or `S`, opens a panel with the advisory above and every reference the text draws on. In the handbook, the part details and the “In depth” sections, each paragraph, table row and chart value carries its own link, which opens the document at the page it came from.

## What you can do

### Take the tour

Use **Guided tour** to jump to any of the thirteen stops, or **Next stop** to follow them in order. Dragging during a camera move takes control immediately. If the device requests reduced motion, camera changes and door close-ups are instant.

Choose **Front**, **Above** or **Exterior** to change the angle without losing your place. **Tour view** returns to the current stop. On larger screens, **Labels** toggles the callouts. Select a part name on the model to open its description.

Each stop is a short read with an **In depth** section below it for anyone who wants more, and a button to the matching chapter of the handbook.

| | |
| --- | --- |
| ![The reactor coolant system seen through the front cut](screenshots/02-reactor-coolant-system.png) | ![The ice bed: columns of perforated baskets held by lattice frames](screenshots/03-ice-bed.png) |
| Where the steam would come from: reactor vessel, steam generators, pumps. | The ice bed: 81 baskets to a bay, held in line by lattice frames. |
| ![Lower inlet doors and turning vanes, with a figure for scale](screenshots/04-lower-inlet-doors.png) | ![The upper plenum: air handling units, glycol headers and the bridge crane](screenshots/05-upper-plenum.png) |
| Lower inlet doors and turning vanes. The figure is 1.8 m tall. | The upper plenum: air handling units, glycol headers, the bridge crane. |

### Read the handbook

**Handbook**, or `B`, opens a full-page reader over the model. Its chapters cover why anyone would put ice in a reactor building, the building shell by shell, the reactor inside, the ice bed, the doors, the refrigeration, the accident against the clock, long-term cooling, hydrogen, upkeep, the tests behind the design, a comparison of the plants, and the history, including the ice condenser plants that were designed to float and never built. A glossary explains the terms.

![The handbook open at the accident chapter](screenshots/14-handbook.png)

- **Search** looks through the handbook, the glossary and all 45 part descriptions at once.
- **Charts** show the pressure in the building over two days, where the heat goes, and how the plants compare. Each has its values written out, or in a table underneath.
- **The timeline** sets the accident on a real clock, from the first tenth of a second to days later, where the animation in the model compresses it into twelve seconds. Its buttons jump to the matching moment in the model.
- **The ice calculator** shows how much heat a given mass of ice can take.
- **Printing** the page with the handbook open gives the whole handbook as a plain document of about 70 pages.

### Link to anything

The address follows what is on show, so it can be copied and shared: `#stop/doors`, `#part/igniter` and `#read/accident` open at that stop, part or chapter once the advisory is dismissed.

### Watch the doors move

At stop 6, choose **Open inlet doors** to see the leaves swing. At stop 7, choose **Open deck doors** to see the intermediate doors and the top blankets lift in turn. Choose **Close** on the same control to reverse the movement.

<details>
<summary>Watch the animated preview of stops 6 and 7</summary>

![The inlet doors swing open and shut, then the deck doors lift and settle](screenshots/door-motion.webp)

</details>

### Play the pipe-break sequence

An illustrative run of the first moments of a loss-of-coolant accident. Steam floods the lower compartment, pushes the lower inlet doors open, rises through the ice and condenses, and what is left lifts the deck doors into the upper compartment. Meltwater pools on the floor below as it runs.

Choose a playback speed from 0.25× to 2×. Scrubbing pauses on the chosen frame. Select a numbered step to jump to it. At the end of the 12-second illustration the view holds for inspection, and **Replay** starts it again. The colours distinguish steam, cooled flow and falling water.

![The pipe-break sequence paused part-way, with steam in the ice bed and meltwater on the floor](screenshots/06-pipe-break-sequence.png)

### Watch long-term cooling

The stop after the sequence has its own moving view: spray falling from the ring headers under the dome, and the air return path that takes upper-compartment air down through the fans, round the lower compartment, and back up through the ice.

![Containment spray and the air return path](screenshots/07-long-term-cooling.png)

Both animations are schematic. Particles follow authored paths with compressed timing; nothing is simulated.

### Identify any part

Click or tap a part, or hover to see its name. The part is highlighted and a panel describes what it is and what it does, gives its key figures, goes into depth, and links the parts it connects to and the tour stop and chapter that cover it. There are 45 identifiable parts, from the shield building down to a single hydrogen igniter.

![A steam generator selected, with its description and figures](screenshots/08-identify-a-part.png)

### Go to a part

Choose a part by name in **Layers** and the camera flies to a view of it, including the parts that cannot be seen from the front: the pressurizer, the air return fans, the personnel airlock. For a part you have clicked or picked by its label, choose **Go to this part** or press `F`. **Tour view** takes you back.

Of a part that occurs several times, the view shows one. Going to the meltwater moves to the end of the pipe-break sequence, because the pool exists only then.

![A hydrogen igniter on the crane wall, reached from the parts list](screenshots/13-go-to-a-part.png)

### Peel the layers

**Layers** lets you hide the shield building, steel vessel, interior concrete, ice baskets, ice condenser structure, polar crane and outdoor equipment. Hiding a layer removes its shadows and makes the parts behind it selectable. Use **Show all** to restore every layer. Search the parts list by name to go straight to an item, even if its layer was hidden.

![The shield building, steel vessel and ice baskets switched off](screenshots/09-layers.png)

### Find a part from anywhere

A selected part also shows through whatever is in front of it. Here the reactor vessel is selected and seen from behind the building, through the shield wall. This view also shows the outdoor equipment: the refuelling water storage tank, the glycol chillers with their lines climbing to the ice condenser, the main steam valve rooms, and the platform outside the equipment hatch.

![The reactor vessel showing through the shield building from the rear](screenshots/10-exterior-see-through.png)

## Controls

| Action | Input |
| --- | --- |
| Orbit | Drag, or arrow keys |
| Zoom | Scroll or pinch, or `+` `-` |
| Pan | Right-drag, Shift-drag, or two fingers |
| Reset camera | `R`, **Reset view** or **Tour view** |
| Camera presets | **Front**, **Above**, **Exterior** |
| Identify a part | Click or tap it; `Esc` or **Close** clears it |
| Go to the selected part | **Go to this part**, or `F` |
| Handbook | **Handbook**, or `B`; `Esc` returns to the model |
| Layers and parts list | **Layers**, or `L` |
| Sources and advisory | **Sources**, or `S` |
| Tour stops | **Guided tour**, progress segments, arrow buttons or `[` `]` |
| Inlet and deck doors | The door button or `Space` at stops 6 and 7 |
| Pipe-break sequence | **Play sequence** / **Pause**, or `Space`; drag the slider; click a step |
| Sprays and air return | The button on the long-term cooling stop, or `Space` there |
| Controls help | `?` button, or `H` |
| Performance readout | `G` |
| Higher-quality still | **Still** (full resolution, 160 accumulated samples while the camera rests) |

On a phone in portrait, the tour moves below the model. Scroll the text to see figures and sources or collapse it for a larger view. Tap the model to identify a part. The labels step aside on small screens.

<img src="screenshots/12-phone.png" alt="The phone layout" width="260">

## What is in the model

A representative Westinghouse-style ice condenser containment, built as a layered cutaway so each shell steps back to reveal the next.

**Structure**

- Concrete shield building and basemat, with an access ladder and a vent stack.
- Free-standing steel containment vessel with ring and vertical stiffeners and welded plate seams, containment spray headers under the dome, and the risers that feed them.
- Crane wall, divider deck with handrails, refuelling cavity and primary shield wall, cable trays.
- Equipment hatch with its outside platform, and a personnel airlock.

**Ice condenser**

- 20 of the 24 bays (four are removed by the front cut), with 81 perforated baskets in each.
- Lattice frames with radial straps and support columns, the lower support structure, turning vanes, jointed insulated wall panels, the floor slab and its drains.
- 40 lower inlet door leaves in framed openings, intermediate deck doors and top deck blanket panels, all hinged and animated.
- Air handling units with fan blades in the exposed bays, glycol headers and branch lines, and the bridge crane on its circular rails.

**Reactor systems**

- Reactor vessel with closure studs and control rod drive housings.
- Four steam generators in their enclosures, four reactor coolant pumps, hot, cold and crossover legs.
- Pressurizer with surge line, pressurizer relief tank, four cold-leg accumulators.
- Main steam lines (routing simplified), containment sump, two air return fans, hydrogen igniters and recombiners.
- Polar crane with stiffened girders, operator’s cab, hoist drum and hook, and the refuelling machine over the cavity.

**Outdoors**

- Refuelling water storage tank with its supply line, ladder and roof rail.
- Glycol chiller packages, with supply and return lines climbing the shield building to the plenum.
- Two main steam valve rooms where the rear steam lines leave the building.

**Scale**

- Five figures 1.8 m tall: on the ground, by the tank, on the ice condenser floor, on the operating deck and on the polar crane.

The scene uses 403,196 triangles at the finest basket detail and 254,156 at the coarsest. Basket detail depends on projected size, so one view can use different levels on different displays.

![Looking down into the building from above](screenshots/11-from-above.png)

## Source files (everything is editable text)

There are no binary model or texture assets. The code below is the model source. The files of the whole-plant page are in `plant/` and [listed there](plant/README.md#source-files); it uses the shell, the renderer and the handbook from here.

| File | Role |
| --- | --- |
| `src/plant.js` | **The model.** Dimensions, materials, the list of identifiable parts, and every piece of geometry. |
| `src/materials.js`, `src/figure.js` | The materials and the human figure that both pages use. |
| `src/geometry.js` | Mesh builder: lathed profiles with wall thickness and capped section faces, annular sectors, filleted tubes, prisms, cylinders. |
| `src/content.js` | Tour text, figures, camera stops, callouts, part descriptions and views, layer definitions and the advisory. |
| `src/sources.js` | The reference list. |
| `src/detail.js` | The in-depth text: figures and longer explanations for every part and tour stop, each with its sources. |
| `src/handbook.js` | The handbook chapters and the glossary, as data. |
| `src/reader.js` | The handbook view: contents, search, and the links back to the model. |
| `src/blocks.js` | Draws the paragraphs, tables and other blocks a chapter is made of. |
| `src/charts.js`, `src/iceheat.js` | The handbook's charts, the accident timeline and the ice calculator. |
| `src/cite.js` | Turns a citation such as `mcguire-ufsar:92` into a link to page 92 of that document. On the whole-plant page a citation such as `wtsm-steam@7.1-3` gives the printed page number instead. |
| `src/flow.js` | Authored particle paths for the pipe-break sequence and the long-term cooling view. |
| `src/tour.js` | Camera presets, flight interpolation, door poses and label spacing. |
| `src/shaders.js` | GLSL: PBR shading, procedural concrete, steel plate, panel, perforated-basket and section-hatch surfaces, studio environment, tone mapping. |
| `src/renderer.js` | WebGL 2 renderer: shadow maps, MSAA HDR target, progressive accumulation, layer hiding, part picking, the see-through highlight, GPU timing. |
| `src/batch.js` | Splits each batch into clusters with their own bounds and parts, and picks the ones a pass needs. |
| `src/app.js` | The application shell of both pages: loading, camera, input, UI, the frame loop and its performance budget. |
| `src/main.js` | This page: its model, its text, and the doors, the pipe break and the long-term cooling. |
| `src/blank.js` | Stands in for the renderer where the browser has no WebGL 2, so that the text can still be read. |
| `src/math.js`, `src/dom.js` | Matrix and vector helpers; page element helpers. |
| `tests/` | Node tests for the model and content, and the small software rasteriser (`raster.mjs`) they use to check what a camera sees. |

To add a part: give it an entry in `PARTS` in `plant.js`, call `part('yourKey')` before modelling it, add its description to `PART_INFO` and a camera view to `PART_VIEWS` in `content.js`, and its sourced detail to `PART_DETAIL` in `detail.js`. The tests fail if any of the five is missing, or if the part cannot be seen from its view.

To cite a document: add it to `SOURCES` in `sources.js`, with its number of pages if it is a PDF, and to [References](#references) here. A citation is the source's id and a page of the PDF itself, not the number printed on the page.

## Rendering, and what it does not claim

- Forward renderer, linear HDR (RGBA16F, 4× MSAA), ACES-fitted tone mapping, sRGB output. It falls back to 8-bit targets if float render targets are unavailable.
- GGX specular and Lambert diffuse with a clearcoat lobe; one shadow-mapped key light, a rim light, and an **analytic** studio environment (softboxes defined in the shader, not an HDR photograph).
- While the camera rests the image accumulates over 40 samples: sub-pixel jitter for anti-aliasing, a jittered key light for soft shadow edges, and four re-drawn "sky" shadow directions per sample that converge to ambient occlusion.
- This is a rasterised approximation, **not** a path tracer. There is no bounced light; interiors use a constant ambient floor and a dim neutral reflection fallback instead.
- A depth pre-pass runs before the main pass, so the costly main shader runs once per visible pixel instead of once for every surface stacked behind it (2.7 to 5.1 times per pixel without it, measured at three tour stops). It is skipped on software rasterizers, which do not benefit.
- Picking draws the scene into a single pixel on demand. The see-through highlight uses the alpha channel as a stencil, so its tint is even however many layers of the part are stacked.

## Which graphics card is used

The page asks the browser for the high-performance GPU, but **on Windows the browser decides, not the page**: Chrome and Edge run on whichever adapter Windows assigns them and ignore the request. On a laptop with both integrated graphics and a dedicated card, that is usually the integrated one.

Press `G` to see which is in use; the last line of the readout names it. To move the browser to the dedicated card:

1. Open Windows Settings, then System, Display, Graphics.
2. Add the browser to the list and set it to **High performance**.
3. Close the browser completely, reopen it and reload the page.

In Chrome or Edge, enabling `force-high-performance-gpu` on the flags page and relaunching does the same.

When the page finds itself on integrated graphics under Windows it shows a notice with these steps until dismissed. It also runs lighter there: 2048-pixel shadow maps instead of 4096, and 2× MSAA instead of 4×. The picture at rest is refined to the same result either way.

## GPU load

The page is built to leave the GPU alone whenever it can:

- **Nothing runs when nothing changes.** Once the picture has converged, no frame callback is scheduled at all. Any input starts the loop again.
- **Keep the refined picture.** When you close the handbook or return to the tab, an unchanged view comes straight back from the accumulated image. A partly refined view continues where it left off.
- **Frame-rate cap.** Displays up to 100 Hz are drawn every refresh. Faster ones are drawn every second or third refresh: 120 Hz gets 60 frames a second and 144 Hz gets 72.
- **Lower resolution while moving.** A moving frame is limited to about 1.15 million pixels (1.7 million while only an animation is running) and stretched to fit. The full-resolution picture comes back about a tenth of a second after the camera stops. Resolution changes through the viewport, so no buffer is reallocated.
- **GPU-time budget.** Where the browser reports real GPU time (`EXT_disjoint_timer_query_webgl2`, in Chrome and Edge on desktop), moving frames are held to about 6 ms by lowering the resolution further, down to 50%. Elsewhere the same control reacts to late frames instead.
- **Baskets by distance.** A basket is fourteen-sided up close, eight-sided at mid range and five-sided from the overview, where it is two or three pixels wide. They are also back-face culled.
- **One fewer copy while moving.** The first sample goes straight from the multisampled target into the accumulation texture. Only later samples need a separate pass to blend them in.
- **Paced refinement.** The refinement samples, each of which redraws five shadow maps, are spread to about 30 a second.
- **Only what a pass can see.** The model is drawn in clusters of neighbouring triangles, each with its own bounds. A cluster outside the view, or outside what a shadow map covers, is skipped, and so is one whose parts are all hidden. The back faces of closed solids, which can never be seen, are not drawn. Picking a part draws only the clusters under the pointer.
- **Cheaper shadows.** Shadow maps never use the finest baskets, and leave out details finer than one of their pixels. While the camera moves they are kept from one frame to the next, and drawn again only when something moves or the view leaves the area they cover.
- **Smaller vertices and a simpler shader.** Smooth sections of a lathed surface share a ring of vertices wherever the normals match exactly. A vertex takes 20 bytes, and the shadow, depth and picking passes read only 16 of them. Surfaces without a pattern are drawn with a shader that has none.
- **Pausing the sequence** stops particle generation and uploads. After the still has settled the frame loop stops. Hidden layers skip whole draw calls when a batch has no visible parts.
- **Resolution ceiling.** The canvas is limited to about 3.7 million pixels, the equivalent of 2560 × 1440 (8.3 million, or 3840 × 2160, with **Still** on), whatever the display.

These limits are constants at the top of `src/app.js`.

### What the changes of December 2026 saved

Measured on one machine, before and after, on the same five views at 960 × 600. There was no graphics card in it: the page's own renderer was run on Mesa's llvmpipe, which does the work of a graphics card on the processor. So the figures show how much less there is to do, not how fast a real card will be.

| | Before | After |
| --- | --- | --- |
| Time for a frame while the camera moves | 293 to 759 ms | 222 to 567 ms, about a quarter less in each view |
| Time for one refinement sample | 476 to 993 ms | 351 to 720 ms, about a quarter less in each view |
| Triangles in a refinement sample at the inlet doors | 2.42 million | 1.71 million |
| Triangles drawn to identify a part under the pointer | 403,196 | 23,162 on average |
| Time to identify that part | 8.9 ms | 0.9 ms |
| Memory for the geometry | 8.7 MB | 5.7 MB |

The picture is the same but for small differences at edges and in shadows. On the five views the average change of a pixel was between 0.02 and 0.72 out of 255, the largest of these at the inlet doors.

`G` shows frames drawn per second, GPU time per frame where available, render resolution, triangles submitted, an estimate of GPU memory in use, and the GPU's name and tier. To compare the depth pre-pass on and off, run this in the browser console (the page freezes while it runs):

```
__ice.bench()
```

## Tests

```
node --test "tests/*.test.mjs"
```

The tests require Node 22 or later and use no packages. They cover both pages. They check geometry, which clusters and rendering passes the renderer submits, triangle budgets, particle data, camera paths, the visibility of every part from its own view, door motion, label spacing, layer membership and the links between the tour, references, page and shaders. For the in-depth text they check that every statement names a source that exists and a page within it, that every link and button inside the page leads somewhere, that every chapter can be drawn with all of its text, and that no reference is listed without being used. They cannot tell whether a page says what the text says; see [What was checked](#what-was-checked-and-what-was-not). GitHub Actions runs them on pull requests that touch the models, pages or tests. Browser rendering and external reference availability require separate checks.

## Accuracy notes

- The model is an illustration, not an engineering model and not any specific plant. Dimensions are approximate, and thin steel (the containment shell, door panels, lattice straps) is thickened so it survives normal viewing distance.
- Some things are placed for visibility rather than fidelity. The main steam lines are routed simply. The glycol chillers are drawn outdoors; the refrigeration plant is outside the containment, but in a building. The figures stand where nobody would with the plant running.
- The model follows the steel-shell plants (Sequoyah, Watts Bar, McGuire, Catawba): a free-standing steel vessel inside a concrete shield building, with an annulus between. D.C. Cook is different: one steel-lined reinforced concrete containment, with no separate shell and no annulus.
- Figures in the text come from the documents under [References](#references). They vary by unit and by licence amendment, and the ones quoted may since have been superseded. Treat them as approximate and check a plant's current safety analysis report and technical specifications before relying on any of them.
- The pipe-break sequence and the long-term cooling view are authored animations with compressed timing. Nothing in them is simulated. The times and pressures in the handbook’s accident chapter are the plants’ own published calculations, which assume the worst break and that some of the safety equipment fails. They are not predictions.
- It was written without Three.js or Blender, as a dependency-free WebGL 2 renderer.

### Where the plants differ

The text gives ranges where the plants disagree. These are the values found in the references:

| | D.C. Cook | Sequoyah | Watts Bar | McGuire | Catawba |
| --- | --- | --- | --- | --- | --- |
| Containment design pressure | 12 psig | 10.8 psig (1980, 1990); 12 psig (2013) | 13.5 psig (Unit 1, 2001); 15 psig (Unit 2) | 15 psig | 15 psig |
| Minimum ice required | 2,200,000 lb | 2,187,250 lb as found (2013) | 2,404,500 lb (Unit 2) | 1,890,000 lb | 2,132,000 lb |
| Ice bed temperature limit | 27 °F | 27 °F | 27 °F | 27 °F | not found; normal range 10 to 20 °F |
| Air return fan start delay | 270 to 300 s (Unit 1); about 2 min (Unit 2) | 10 ± 1 min | 8 to 10 min | 9 ± 1 min | 9 ± 1 min |

Common to all: 24 bays over a 300° arc, 24 pairs of lower inlet doors, and two air return fans or fan trains. The total of 1,944 baskets is printed for Sequoyah and in the standard specification, and follows from the layout McGuire describes. The handbook’s chapter on the plants has a longer comparison, with a source for each entry.

### What was checked, and what was not

The in-depth text was written in December 2026 from forty public documents, mostly the plants' own safety analysis reports and the regulator's evaluations. Each fact was taken from a page that was opened, with a passage recorded and matched by a script against that page, and was then checked by a second reading that tried to refute it. Those readings, like the text, were done by an AI model working from the documents, not by an engineer. Nobody from a plant or from the regulator has checked any of it.

The same exercise went back over the older tour text and part descriptions, and corrected these among others:

- At McGuire and Catawba the containment sprays do not draw on the outdoor storage tank after a pipe break. They are started later, by hand, and draw on the sump. The text had one arrangement for all plants.
- The air return fans move air from the upper compartment down to the lower one, and it then rises through the ice. The text had it going down through the ice.
- Those fans wait about 2 to 10 minutes, depending on the plant. The text said 5 to 10, which missed D.C. Cook’s Unit 2.
- An ice condenser containment has roughly half the free volume of a large dry one. The text said half to two-thirds.
- Sequoyah's design pressure is given as 10.8 psig in 1980 and 1990 documents and as 12 psig in a 2013 one.
- The comparison with a large dry containment had included Surry, which is a different type. The range for large dry containments is now 47 to 60 psig rather than 45 to 60.
- Chilled air flows inside the hollow wall panels, not behind them.
- Sequoyah's first igniters were indeed diesel engine glow plugs. An earlier version had taken that out as unconfirmed.

Some things could not be confirmed from a document that was opened:

- A 27 °F limit for Catawba's ice bed. Its report gives only the normal range.
- Several details of ordinary plant equipment drawn in the model, such as the cable trays, the main steam valve rooms and the position of the vent stack. The model is schematic there.
- Loviisa, Ohi and the floating plants rest partly on operators' pages, news reporting and secondary histories, which are marked as such in the references.
- The documents are of different dates, from 1976 to 2025. A figure may have been superseded at the plant since.

If you find an error, please open an issue.

## References

Public documents the text draws on, in the order the page lists them; the small numbers in the handbook’s tables are these. The note after each says what it was used for. Most are large PDFs on the U.S. Nuclear Regulatory Commission's site, which can be slow and sometimes refuses automated requests; they open in a browser.

1. [D.C. Cook Updated Final Safety Analysis Report, Chapter 5, "Containment System" (Rev. 30)](https://www.nrc.gov/docs/ML2112/ML21125A562.pdf). Indiana Michigan Power, in NRC ADAMS, ML21125A562. *Ice bed, doors, decks, refrigeration, divider barrier; the steel-lined concrete containment; 12 psig design pressure.*
2. [McGuire Updated Final Safety Analysis Report, Chapter 6, "Engineered Safety Features" (2020)](https://www.nrc.gov/docs/ML2030/ML20309A729.pdf). Duke Energy, in NRC ADAMS, ML20309A729. *Baskets, lattice frames, lower inlet doors, turning vanes, deck doors, air handling units and glycol loop; 15 psig; free volume; fan delay.*
3. [Catawba Updated Final Safety Analysis Report, Chapter 6 (2018)](https://www.nrc.gov/docs/ML1830/ML18305A298.pdf). Duke Energy, in NRC ADAMS, ML18305A298. *Section 6.7 describes the ice condenser; 15 psig design pressure; free volume; fan delay.*
4. [TSTF-336 Rev. 1, reproducing the NUREG-1431 Standard Technical Specifications and Bases for the ice bed and its doors](https://www.nrc.gov/docs/ML0037/ML003735321.pdf). Technical Specifications Task Force, in NRC ADAMS, ML003735321. *1,944 baskets, 24 bays, 300° arc, 27 °F limit, boron and pH, sublimation and frost, flow channel checks, door opening order.*
5. [Watts Bar Unit 2 Technical Specifications (developmental revision, 2013)](https://www.nrc.gov/docs/ML1335/ML13357A053.pdf). Tennessee Valley Authority, in NRC ADAMS, ML13357A053. *Minimum ice mass, 27 °F limit, air return fan delay of 8 to 10 minutes.*
6. [McGuire Technical Specification 3.6.12, "Ice Bed", and Bases (Amendments 217/199)](https://www.nrc.gov/docs/ML0327/ML032760444.pdf). NRC ADAMS, ML032760444. *Minimum ice mass of 1,890,000 lb, the lowest of the plants checked, and the checks on the ice.*
7. [D.C. Cook Unit 1 Technical Specifications Bases](https://www.nrc.gov/docs/ML1635/ML16355A102.pdf). Indiana Michigan Power, in NRC ADAMS, ML16355A102. *Minimum ice mass; recirculation fans that start after 270 to 300 seconds.*
8. [Sequoyah Improved Technical Specifications Conversion, Enclosure 2, Volume 11 (Section 3.6, Containment Systems)](https://www.nrc.gov/docs/ML1333/ML13330A931.pdf). Tennessee Valley Authority, in NRC ADAMS, ML13330A931. *Ice bed limits, air return fan delay, and the emergency gas treatment system that holds the annulus below atmospheric pressure.*
9. [NUREG-0011 Supplement 3, Safety Evaluation Report for Sequoyah Nuclear Plant (1980)](https://www.osti.gov/etdeweb/servlets/purl/20472055). U.S. Nuclear Regulatory Commission, hosted by OSTI. *Sequoyah design pressure as given in 1980 (10.8 psig), its free volume, and the first igniters.*
10. [NUREG-1150, "Severe Accident Risks: An Assessment for Five U.S. Nuclear Power Plants", Volume 2, Appendix C](https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr1150/v2/sr1150v2appc.pdf). U.S. Nuclear Regulatory Commission, 1990. *Side-by-side free volume and design pressure for Sequoyah (ice condenser), Zion (large dry) and Surry (subatmospheric); hydrogen at Three Mile Island.*
11. [NUREG/CR-6906, "Containment Integrity Research at Sandia National Laboratories: An Overview"](https://www.sandia.gov/app/uploads/sites/172/2022/03/NUREG_CR-6906-ContSum.pdf). Sandia National Laboratories for the U.S. NRC, 2006. *Two decades of pressure tests on model containments, after a readable account of the containment types with a figure of an ice condenser one.*
12. [NRC Information Notice 89-79, "Degraded Coatings and Corrosion of Steel Containment Vessels"](https://www.nrc.gov/docs/ML0311/ML031190084.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML031190084. *Steel shell about one inch thick and a six-foot annulus at McGuire and Catawba.*
13. [NUREG-0933, Item B-54, "Ice Condenser Containments"](https://www.nrc.gov/sr0933/section-2-task-action-plan-items/item-b-54-ice-condenser-containments). U.S. Nuclear Regulatory Commission. *The regulator's own short summary of the design.*
14. [NUREG-0933, Issue 189, susceptibility of ice condenser and Mark III containments to early failure from hydrogen combustion](https://www.nrc.gov/sr0933/section-3-new-generic-issues/issue-189-susceptibility-ice-condenser-containments-early-failure-hydogen-combustion-during-severe). U.S. Nuclear Regulatory Commission. *Why a small, low-pressure containment is more exposed to hydrogen burns.*
15. [McGuire Technical Specification Bases, including B 3.6.9 "Hydrogen Mitigation System" and B 3.6.16 "Reactor Building"](https://www.nrc.gov/docs/ML1414/ML14142A011.pdf). Duke Energy, in NRC ADAMS, ML14142A011. *Thermal igniters and why ice condenser units need them; the annulus ventilation system.*
16. ["Combustible Gas Control in Containment", final rule, 68 FR 54123 (16 September 2003)](https://www.govinfo.gov/content/pkg/FR-2003-09-16/html/03-23554.htm). U.S. Nuclear Regulatory Commission, via GovInfo. *Removed the requirement for hydrogen recombiners; kept hydrogen control for ice condenser and Mark III containments.*
17. [10 CFR 50.44, "Combustible gas control for nuclear power reactors"](https://www.law.cornell.edu/cfr/text/10/50.44). Code of Federal Regulations, via Cornell Legal Information Institute. *The rule as it stands.*
18. [Westinghouse Technology Systems Manual, Section 3.2, "Reactor Coolant System"](https://www.nrc.gov/docs/ML1122/ML11223A213.pdf). U.S. NRC Technical Training Center, in ADAMS, ML11223A213. *Loop layout, steam generators, pumps, pressurizer, surge line and relief tank.*
19. [Catawba Updated Final Safety Analysis Report, Appendix 4A, Table 4-1, "Reactor Design Comparison Table"](https://www.nrc.gov/docs/ML1830/ML18305A292.pdf). Duke Energy, in NRC ADAMS, ML18305A292. *Reactor power, pressure and coolant temperatures of Units 1 and 2 (3,469 and 3,411 MW).*
20. [Westinghouse Technology Systems Manual, Section 5.2, "Emergency Core Cooling Systems"](https://www.nrc.gov/docs/ML1122/ML11223A220.pdf). U.S. NRC Technical Training Center, in ADAMS, ML11223A220. *Accumulators, the refuelling water storage tank, and the switch to recirculation from the sump.*
21. [Westinghouse Technology Systems Manual, Section 5.3, "Containment"](https://www.nrc.gov/docs/ML1122/ML11223A221.pdf). U.S. NRC Technical Training Center, in ADAMS, ML11223A221. *The large dry containment used for comparison: about 2 million ft³ and 60 psig.*
22. [Westinghouse Technology Systems Manual, Section 5.4, "Containment Temperature, Pressure and Combustible Gas Control Systems"](https://www.nrc.gov/docs/ML1122/ML11223A222.pdf). U.S. NRC Technical Training Center, in ADAMS, ML11223A222. *Containment spray, from the storage tank and then from the sump.*
23. [Westinghouse Technology Systems Manual, index of all chapters](https://www.nrc.gov/docs/ML1122/ML11221A368.html). U.S. NRC Technical Training Center, in ADAMS, ML11221A368. *Sections 3.1 (reactor vessel, control rod drop) and 17.1 (fuel handling, the flooded refuelling cavity) were also used.*
24. [Reactor Concepts Manual, "Pressurized Water Reactor (PWR) Systems"](https://www.nrc.gov/reading-rm/basic-ref/students/for-educators/04.pdf). U.S. NRC Technical Training Center. *The most readable starting point for how a pressurized-water reactor works.*
25. [List of Power Reactor Units](https://www.nrc.gov/reactors/operating/list-power-reactor-units.html). U.S. Nuclear Regulatory Commission. *The ten operating U.S. units; each unit's page gives its containment type as "Wet, Ice condenser".*
26. [Loviisa power plant history](https://www.fortum.com/energy-production/nuclear-power/plants/loviisa/history). Fortum. *Two VVER-440 units whose steel containment and ice condensers were built under Westinghouse licences.*
27. ["Kansai opts to retire older Ohi units"](https://world-nuclear-news.org/articles/kansai-opts-to-retire-older-ohi-units). World Nuclear News, 22 December 2017. *Japan's only ice condenser reactors, and the decision to retire them. News reporting, not a primary document.*
28. [Watts Bar Unit 2 Final Safety Analysis Report, Amendment 96, Sections 6.3 to 6.8](https://www.nrc.gov/docs/ML0935/ML093570498.pdf). Tennessee Valley Authority, in NRC ADAMS, ML093570498. *The longest public description of the ice condenser: every component, its loads and its tests (Section 6.7).*
29. [Watts Bar Unit 1 Technical Specification Change TS-01-09, "Ice Condenser Ice Weight Reduction", minor corrections (2001)](https://www.nrc.gov/docs/ML0136/ML013620377.pdf). Tennessee Valley Authority, in NRC ADAMS, ML013620377. *Calculated containment pressure and melted ice against time; 13.5 psig design pressure.*
30. [D.C. Cook Unit 1 Updated Final Safety Analysis Report, Section 14.3, "Reactor Coolant System Pipe Rupture" (Rev. 33)](https://www.nrc.gov/docs/ML2530/ML25307A085.pdf). Indiana Michigan Power, in NRC ADAMS, ML25307A085. *The current accident analysis: air compression, peak pressure, when the ice is gone, steam line breaks, and the Waltz Mill tests.*
31. [D.C. Cook Unit 1 Updated Final Safety Analysis Report, tables for Section 14.3 (Rev. 32)](https://www.nrc.gov/docs/ML2415/ML24159A165.pdf). Indiana Michigan Power, in NRC ADAMS, ML24159A165. *Where the heat goes: the energy accounts at the end of blowdown, at ice melt-out and at peak pressure.*
32. [D.C. Cook Unit 2 Updated Final Safety Analysis Report, Section 14.3.4, "Containment Integrity Analysis" (Rev. 30)](https://www.nrc.gov/docs/ML2112/ML21125A500.pdf). Indiana Michigan Power, in NRC ADAMS, ML21125A500. *The same analysis for the second unit.*
33. [McGuire Updated Final Safety Analysis Report, Chapter 1, "Introduction and General Description of Station" (2020)](https://www.nrc.gov/docs/ML2030/ML20309A739.pdf). Duke Energy, in NRC ADAMS, ML20309A739. *The station as a whole, and how it compares with similar plants.*
34. [TSTF-429 Rev. 3, "Ice Mass Determination Surveillance Requirements" (2003)](https://www.nrc.gov/docs/ML0332/ML033280035.pdf). Technical Specifications Task Force, in NRC ADAMS, ML033280035. *How the ice is weighed, sampled and kept topped up.*
35. [Catawba Amendments 209 and 203, revised means of determining ice mass, with the NRC safety evaluation (2003)](https://www.nrc.gov/docs/ML0327/ML032750737.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML032750737. *The regulator's reasoning on sampling and sublimation.*
36. [Technical Report Supporting Closure of Generic Issue 189, hydrogen combustion in ice condenser and Mark III containments](https://www.nrc.gov/docs/ML1300/ML13008A361.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML13008A361. *Backup power for the igniters if all normal power is lost, and the link to Fukushima.*
37. [NUREG/CR-2486, "Final Results of the Hydrogen Igniter Experimental Program" (1982)](https://www.nrc.gov/docs/ML0716/ML071690069.pdf). Lawrence Livermore National Laboratory for the U.S. NRC, in ADAMS, ML071690069. *The burn tests of the glow plugs first used at Sequoyah.*
38. [Westinghouse Technology Systems Manual, Section 3.1, "Reactor Vessel and Internals"](https://www.nrc.gov/docs/ML1122/ML11223A212.pdf). U.S. NRC Technical Training Center, in ADAMS, ML11223A212. *The reactor vessel, fuel, control rods and their drives.*
39. [NUREG-0054, Safety Evaluation Report on the Floating Nuclear Plants of Offshore Power Systems, Supplement 1 (1976)](https://www.nrc.gov/docs/ML1924/ML19242D918.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML19242D918. *The eight barge-mounted ice condenser plants that were licensed for manufacture and never built.*
40. [Donald C. Cook Nuclear Plant, Annual Operating Report, 1980](https://www.nrc.gov/docs/ML1731/ML17319A733.pdf). Indiana & Michigan Electric, in NRC ADAMS, ML17319A733. *Ice condenser work and changes in an ordinary year.*
41. [NRC news announcement RIII-97-86 and Confirmatory Action Letter to D.C. Cook (22 September 1997)](https://www.nrc.gov/docs/ML0037/ML003707112.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML003707112. *Why both units at Cook were shut down.*
42. [SECY-98-072, Weekly Information Report for the week ending 3 April 1998](https://www.nrc.gov/reading-rm/doc-collections/commission/secys/1998/secy1998-072/1998-072scy.pdf). U.S. Nuclear Regulatory Commission. *Cook's decision to melt and replace its ice.*
43. [Closure of the Restart Action Matrix for D.C. Cook Unit 1 (12 December 2000)](https://www.nrc.gov/docs/ML0125/ML012560091.pdf). U.S. Nuclear Regulatory Commission, in ADAMS, ML012560091. *What had to be put right before Cook could run again.*
44. [Nuclear Power in the USA, table of operating reactors](https://world-nuclear.org/information-library/country-profiles/countries-t-z/usa-nuclear-power). World Nuclear Association. *Output, construction start and first grid connection of each unit. An industry body, not a regulator.*
45. ["Japan closes Ohi 1&2 and Monju" (2017)](https://www.neimagazine.com/news/japan-closes-ohi-12-and-monju-6014448/). Nuclear Engineering International. *Why the two units were not upgraded. News reporting.*
46. [Lundström, Routamo, Tuomisto and Theofanous, "Hydrogen management strategy for the Loviisa NPP", abstract](https://www.osti.gov/etdeweb/biblio/20047080). OSTI, record 20047080. *Finland's different answer to hydrogen. Only the abstract was read.*
47. [Offshore nuclear plants, a history of Offshore Power Systems](https://whatisnuclear.com/offshore-nuclear-plants.html). whatisnuclear.com. *Dates of the floating plant project. A secondary source.*
48. ["Maintaining Nuclear Plant Ice Condensers: A Cool Responsibility"](https://www.powermag.com/maintaining-nuclear-plant-ice-condensers-a-cool-responsibility/). POWER Magazine. *An accessible trade-press account of the work at Watts Bar.*

## About the screenshots

The picture of the whole plant was drawn on a software renderer, as [its own page explains](plant/README.md#about-the-pictures). The rest of the gallery shows the running WebGL page of the ice condenser in Chrome at 1440 × 900 and a 390 × 844 phone viewport. The stills settled to 40 samples. The spray and air return view was captured during playback. The animated preview uses frames from the door controls sampled at 20 frames per second. The close-ups, colours and effects are illustrative.
