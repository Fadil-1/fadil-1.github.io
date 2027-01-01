---
layout: nibtrac
title: Nomenclature & Notes
date_child: December 31st, 2026
permalink: /projects/nibtrac/nomenclature-and-notes/
date: '2026-12-31'
---

# Nomenclature & Notes

This page defines the notation and drawing conventions used throughout the Nibtrac posts.

## Breadboards, Components and Bits

I use the letter **B** followed by two digits to number the breadboards. For example, **B12** is breadboard 12.

In the schematics, **Q** stands for a transistor, **R** for a resistor, **C** for a capacitor and **SW** for a switch.

Component numbering starts over on each breadboard. To distinguish Q1 on breadboard 3 from Q1 on breadboard 10, I write **B03_Q1** and **B10_Q1**.

**X** and **Y** are the two 4-bit operands. **P** is the 8-bit Product Register. It also stores the results of addition and subtraction.

Bits are numbered from right to left. Bit 0 is the least significant bit (LSB).

In [Figure 3 of the overview]({{ '/projects/nibtrac/' | relative_url }}#figure-3), X is 9 (`1001`). **X3** and **X0** are HIGH, while **X2** and **X1** are LOW.

## Schematic Symbols

Each of the twelve main breadboards has two schematics, one with the logic gates and the other with the 2N7000 MOSFETs and resistors that make up those gates.

**HIGH** and **LOW** refer to logic 1 and logic 0, respectively. I use **ON** and **OFF** for the state of a component, such as a switch or an LED.

An exclamation mark indicates inversion. For example, **!P2** is HIGH when **P2** is LOW and vice versa. The small circle at the output of a gate means the same thing.

A filled dot marks a junction of three or more wire branches. Wires that cross without a dot are separate.

<span id="led-drivers-and-board-connections"></span>

### Open-Drain Outputs

In Figure 1, the underlined diamond inside the inverter symbol means the output is **open-drain**.

<figure id="open-drain-driver">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 156" width="520" height="156" role="img" aria-labelledby="driver-title driver-description" style="display:block;width:100%;max-width:520px;height:auto;margin:auto">
    <title id="driver-title">Open-drain inverter driving the BUSY LED</title>
    <desc id="driver-description">BUSY drives Q33 on B03. Its triangle contains an underlined diamond and has an inversion circle at the tip. The output connects to LED1 on B10, with R24 between its anode and the positive supply.</desc>
    <g stroke="#000" stroke-width="2.2" fill="none" stroke-linejoin="round">
      <path d="M66 82 H110 M110 39 V125 L186 82 Z"/>
      <path d="M139 68 L151 80 139 92 127 80 Z M127 97 H151"/>
      <circle cx="192" cy="82" r="6"/>
      <path d="M198 82 H281 M281 66 V98 M309 82 H356 L360 73 368 91 376 73 384 91 392 73 400 91 404 82 H488 V58 M474 58 H502"/>
      <path d="M281 82 L309 68 V96 Z" fill="#000"/>
      <path d="M285 59 L270 44 M300 59 L285 44"/>
      <path d="M267 41 L276 45 271 50 Z M282 41 L291 45 286 50 Z" fill="#000" stroke-width="1"/>
    </g>
    <g fill="#000" font-family="Arial, Helvetica, sans-serif" font-size="17" text-anchor="middle">
      <text x="32" y="88">BUSY</text>
      <text x="139" y="148">B03_Q33</text>
      <text x="295" y="26">B10_LED1</text>
      <text x="380" y="26">B10_R24</text>
      <text x="380" y="48">2.2 kΩ</text>
      <text x="488" y="45">+5 V</text>
    </g>
  </svg>
  <figcaption>Figure 1: Open-Drain Output</figcaption>
</figure>

When **BUSY** goes HIGH, Q33 turns on and pulls the cathode of LED1 LOW. When Q33 turns off, the drain is left open.

The transistor (**B03_Q33**) is on B03, whereas the LED and its resistor are on B10. On the schematic for B03 alone, I simply refer to the transistor as **Q33**.

## Connections Between Breadboards

I use an **output flag** for a signal that leaves a breadboard and an **input flag** for one that enters it.

In Figure 2, **WRITE** leaves B02 and enters B06. Notice how the wire connects to the flat end of the flag on B02 and to the pointed end on B06.

<figure id="signal-flags">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 250" width="460" height="250" role="img" aria-labelledby="signal-flags-title signal-flags-description" style="display:block;width:100%;max-width:460px;height:auto;margin:auto">
    <title id="signal-flags-title">Signal flags and an internal terminal</title>
    <desc id="signal-flags-description">An output WRITE flag points away from B02, with its wire attached to the flat left side. A matching input WRITE flag points into B06, with its wire attached to the right-hand tip. H2 stays on B04 and is inside a plain rectangle with a wire attached to its left edge.</desc>
    <g fill="none" stroke="#000000" stroke-width="2" stroke-linejoin="round">
      <path d="M 24 56 H 150"/>
      <polygon points="150,36 284,36 304,56 284,76 150,76"/>
      <polygon points="150,116 284,116 304,136 284,156 150,156"/>
      <path d="M 304 136 H 426"/>
      <path d="M 24 216 H 150"/>
      <rect x="150" y="196" width="154" height="40"/>
    </g>
    <g fill="#000000" font-family="Arial, Helvetica, sans-serif" font-size="20">
      <text x="24" y="28">B02 output</text>
      <text x="426" y="108" text-anchor="end">B06 input</text>
      <text x="24" y="188">B04 internal terminal</text>
      <text x="220" y="63" text-anchor="middle">WRITE</text>
      <text x="220" y="143" text-anchor="middle">WRITE</text>
      <text x="227" y="223" text-anchor="middle">H2</text>
    </g>
  </svg>
  <figcaption>Figure 2: Signal Flags and Internal Connections</figcaption>
</figure>

A plain rectangle means the connection stays on the same breadboard. For example, **H2** stays on B04. Its inverse, **!H2**, goes to B02.

## Adder Signals

**A** and **B** are the two 4-bit inputs to the adder. The digit after either letter is the bit number. For example, **B2** is bit 2 of the adder's B input, whereas **B02** is breadboard 2.

**SUM0** through **SUM3** are the four bits of the sum. **C1** through **C4** are the carry outputs of the four full adders.

For example, the full adder for bit 1 adds **A1**, **B1** and the carry **C1** from bit 0. Its outputs are **SUM1** and **C2**, the carry into bit 2.

**C1** can also refer to a capacitor. **B10_C1**, for instance, is the timing capacitor on B10.

## Clock, Controls and Storage

**CLK** is the clock signal and **CLK_DELAYED** is a slightly delayed copy of it. The two clock phases are **SAMPLE** and **TRANSFER**.

I use the suffix **_M** for the output of a master latch. On B06, for example, **P2_M** holds the next value of **P2** until **TRANSFER** goes HIGH.

| Signal | Value selected for the P register |
|---|---|
| **LOAD** | X in the lower four bits and zeros in the upper four |
| **WRITE** | The sum or difference |
| **SHIFT** | The partial product after a right shift |

<p class="table-caption">Table 1: P Register Inputs</p>

<span id="differences-from-the-calculator-in-the-photos"></span>
<span id="when-the-result-is-valid"></span>

**BUSY** is HIGH during a calculation. **VALID** goes HIGH when the result is ready. **NEGATIVE** goes HIGH if the result of a subtraction is negative.