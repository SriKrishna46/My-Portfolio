export type Kind = "SC" | "BR" | "QS" | "SI";

export const kinds: Record<Kind, { name: string; short: string; tools: string; intro: string }> = {
  SC: {
    name: "Structural Calculation",
    short: "Structural calculation",
    tools: "Tekla Tedds, AutoCAD",
    intro:
      "Calculation packages for UK residential extensions, wall removals, chimney breast removals and loft alterations: load tables, load take-down, member design to Eurocode and British Standards, bearings and the structural layout drawings issued with them.",
  },
  BR: {
    name: "Building Regulation Drawing",
    short: "Building Regulation drawing",
    tools: "AutoCAD",
    intro:
      "Full Plans drawing sets for Building Control: existing and proposed layouts developed into foundations, sections, construction build-ups, structural key plans, fire safety and drainage details.",
  },
  QS: {
    name: "Quantity Survey",
    short: "Quantity survey",
    tools: "Bluebeam Revu, Excel",
    intro:
      "Digital take-offs from tender drawings in Bluebeam Revu, built into measured Bills of Quantities in Excel so every quantity can be traced back to a markup on the drawing.",
  },
  SI: {
    name: "Site Inspection Report",
    short: "Site inspection report",
    tools: "MS Word",
    intro:
      "Structural visual inspection reports compiled from the inspecting engineer's site photographs and notes: observations by element, discussion of the cause, recommendations and conclusion.",
  },
};

export type Project = {
  kind: Kind;
  num: number;
  title: string;
  question: string;
  brief: string;
  steps: [string, string][];
  takeaway: string;
};

const sc = (num: number, p: Omit<Project, "kind" | "num">): Project => ({ kind: "SC", num, ...p });
const br = (num: number, p: Omit<Project, "kind" | "num">): Project => ({ kind: "BR", num, ...p });
const qs = (num: number, p: Omit<Project, "kind" | "num">): Project => ({ kind: "QS", num, ...p });
const si = (num: number, p: Omit<Project, "kind" | "num">): Project => ({ kind: "SI", num, ...p });

export const projects: Project[] = [
  // ---------------- Structural calculations ----------------
  sc(1, {
    title: "Rear extension with chimney breast support",
    question: "How do the new opening and the retained chimney breast carry their loads down to the foundations?",
    brief:
      "A package for a house alteration: a new steel beam over the opening, short steel members at the chimney, gallows brackets to support the chimney breast above, new floor joists and a strip foundation.",
    steps: [
      ["Load table and take-down", "Set out roof, floor and wall loads, then took them down to each member. Beam B1 spans 4.9 m with unfactored reactions of 8.7 kN at each end."],
      ["Member design in Tedds", "Designed B1 as a UC 203×203×46 to EN 1993-1-1, two short UC stubs, three 75×75×10 angle gallows brackets to BS 5950 and 50×200 C24 joists at 400 mm centres."],
      ["Foundation and drawings", "Checked a 600 mm wide × 1200 mm deep strip footing to BS 8110 and produced the foundation and proposed floor plans showing every member."],
    ],
    takeaway: "One load take-down table feeds every check, so each reaction can be traced from the roof to the footing.",
  }),
  sc(2, {
    title: "Internal alterations with a steel frame",
    question: "Which sections are needed when several walls are removed and the floor above is re-supported?",
    brief:
      "A 50-page package for opening up the ground floor: three steel beams, two steel posts, timber trimmers around new openings and a concrete lintel.",
    steps: [
      ["Beams", "B1 UC 203×203×46 over 5.70 m, B2 UC 254×254×101 over 5.84 m and B3 UC 203×203×46 over 1.88 m, each analysed and designed in Tedds."],
      ["Posts and trimmers", "Designed SHS 100×100×6.3 posts to EN 1993-1-1 and doubled 50×200 timber trimmers spanning 2.37 m and 5.54 m."],
      ["Layout", "Prepared the proposed plans locating each beam, post and lintel to match the calculations."],
    ],
    takeaway: "Each post is checked for the beam reactions it receives, so the load path continues unbroken to the ground.",
  }),
  sc(3, {
    title: "Calculation package review",
    question: "Does every number in a submitted package agree with the calculations behind it?",
    brief:
      "I checked a full residential calculation package page by page and issued a written corrections schedule covering reactions, load paths, missing calculations and connection details.",
    steps: [
      ["Reactions", "Found timber beam reactions stated as 20.5 / 29.5 kN in the summary when the calculations gave about 1.4 / 2.1 kN."],
      ["Spreader plate", "Re-checked the plate with the governing steel beam reaction (31.9 kN factored): a 295–404 mm bearing length, within the 500 mm plate."],
      ["Load paths and details", "Flagged a loft beam load transfer that was not carried through, missing calculations and a conflict in the bolt grade between drawings."],
    ],
    takeaway: "A summary table can be wrong even when every calculation behind it is right, so each figure has to be traced back.",
  }),
  sc(4, {
    title: "Two-storey house remodel",
    question: "How should the new steelwork be arranged when walls are removed on both floors?",
    brief:
      "A 68-page package: steel beams designed in alternative arrangements, a steel column, a lintel and a bolted beam splice, with beam and column position plans.",
    steps: [
      ["Options", "Designed beams B1, B2 and B5 in three arrangements (A, B and C) so the layout could be chosen on site, all UC 203×203×46 at 2.65 m spans."],
      ["Main members", "Designed B3 over 6.5 m, B4, B6, the column and the lintel to EN 1993-1-1 in Tedds."],
      ["Splice and positions", "Designed a bolted beam splice for installation and drew the ground and first floor beam and column positions."],
    ],
    takeaway: "With the alternative arrangements already designed, the final layout can be chosen without new calculations.",
  }),
  sc(5, {
    title: "Single-storey rear extension",
    question: "Which beams and posts carry the rear wall once it is opened into the extension?",
    brief: "A 48-page package with steel beams, steel posts, flat-roof joists, rooflight trimmers and a strip foundation.",
    steps: [
      ["Steel beams", "B1 UC 152×152×23 over 3.1 m; B2 and B3 UC 203×203×46 over 6.0 m and 6.8 m."],
      ["Posts and timber", "UC 152×152×23 posts, 50×175 and 55×180 C24 joists, and doubled 50×200 trimmers around the rooflight."],
      ["Foundation", "A 600 mm wide × 1000 mm strip foundation, founded 1.5 m below ground level."],
    ],
    takeaway: "Deflection grows with the fourth power of the span, so the 6.0 m and 6.8 m beams are checked for stiffness as well as strength.",
  }),
  sc(6, {
    title: "Kitchen wall removal",
    question: "How are the beam reactions spread safely into the existing masonry?",
    brief: "A package for removing a kitchen wall and forming a double-door opening, with connection details.",
    steps: [
      ["Beams", "B1 UB 178×102×19 over 3.0 m and B2 UC 203×203×46 over the 2.0 m double-door opening."],
      ["Bearing", "Designed a 250×100×40 mm mild-steel spreader plate under B2."],
      ["Details", "Drew the structural layout and connection details issued with the calculations."],
    ],
    takeaway: "A light beam can still need a spreader plate when it bears on weak brickwork.",
  }),
  sc(7, {
    title: "Load-bearing wall removal",
    question: "What size beam replaces a load-bearing wall over a 3.7 m opening?",
    brief: "A compact package for removing a ground floor load-bearing wall.",
    steps: [
      ["Loads", "Built the load table and took down the floor and wall loads onto the new beam."],
      ["Beam", "Designed a UB 203×102×23 (S355) over 3.7 m in Tedds."],
      ["Bearings", "Specified 500×100×25 mm mild-steel spreader plates at each end and drew the layout."],
    ],
    takeaway: "Spreader plates at each end spread the concentrated reactions into the existing masonry.",
  }),
  sc(8, {
    title: "Chimney breast removal on gallows brackets",
    question: "Can the chimney above be supported on brackets once the breasts below are removed?",
    brief: "A package covering two gallows bracket arrangements for the removed chimney breasts, with fabrication drawings.",
    steps: [
      ["Load take-down", "Calculated the self-weight of the retained chimney breast and stack."],
      ["Bracket design", "Designed the top and inclined members as 75×75×10 steel angles to BS 5950, three brackets per breast."],
      ["Drawings", "Produced sections, elevations and plans with the installation sequence."],
    ],
    takeaway: "The inclined member of each bracket works in compression, so its buckling resistance is checked as well as its fixings.",
  }),
  sc(9, {
    title: "Extension with roof alterations",
    question: "How do the new ridge beam, rafters and floor beams work together as one load path?",
    brief:
      "A 60-page package: steel floor beams, a ridge beam on a steel post, gallows brackets, rafters, roof and floor joists, and trimmers.",
    steps: [
      ["Steel", "B1 UC 152×152×51 over 5.2 m, B2 and B3 UC 203×203×86 over 6.5 m, a UC 152×152×51 ridge beam and a 3 m ridge post."],
      ["Timber", "Designed rafters, roof and floor joists (50×175 C24) and three 50×200 trimmers over 3.3 m."],
      ["Brackets and details", "Designed 75×75×10 gallows bracket members and drew the connection and bracket details."],
    ],
    takeaway: "The ridge post reaction had to be followed down through the floor beams to the ground.",
  }),
  sc(10, {
    title: "Timber floor alteration in a flat",
    question: "Do new short-span joists work at the existing floor depth?",
    brief: "A 28-page package with a load take-down, joist design and connection details for an internal floor alteration.",
    steps: [
      ["Loads", "Took down the floor loads, including partitions, onto the new joists."],
      ["Joists", "J1 over 1.36 m and J2 over 0.82 m, both 50×100 C24 at 300 mm centres, designed in Tedds."],
      ["Connections", "Prepared the joist hanger and bearing details."],
    ],
    takeaway: "On short spans the bearing and connection details matter more than bending.",
  }),
  sc(11, {
    title: "Chimney breast support",
    question: "What bracket supports the chimney breast left above a first floor removal?",
    brief: "A 13-page package with gallows bracket design, floor plans and an installation method statement.",
    steps: [
      ["Load", "Calculated the load from the retained chimney above."],
      ["Design", "Designed three 75×75×10 angle gallows brackets to BS 5950."],
      ["Instructions", "Drew the bracket and plate arrangement with fixing and dry-pack instructions."],
    ],
    takeaway: "Clear installation notes on the drawing matter as much as the bracket size.",
  }),
  sc(12, {
    title: "Wall removal in a bungalow",
    question: "How does a 3.5 m beam bear onto existing walls?",
    brief: "A package for removing an internal wall, with beam, spreader plate and connection details.",
    steps: [
      ["Beam", "Designed B1 as a UC 152×152×51 over 3.5 m."],
      ["Bearing", "Specified a 300×100×40 mm mild-steel spreader plate."],
      ["Drawings", "Prepared the structural layout and connection details."],
    ],
    takeaway: "Each beam end bearing was checked as carefully as the beam itself.",
  }),

  // ---------------- Building Regulations drawings ----------------
  br(1, {
    title: "Drawing set review and improvement",
    question: "Does the set give Building Control everything it needs for a Full Plans approval?",
    brief:
      "I reviewed and improved an A1 drawing set covering existing and proposed plans, demolitions, the Building Control specification, fire strategy, structural key plans, setting out and services.",
    steps: [
      ["Register", "Organised the sheets into one drawing register and listed the items to confirm before work starts."],
      ["Compliance", "Checked each sheet against the Approved Documents and recorded the reason for every change."],
      ["Coordination", "Linked the structural key plans to the engineer's beams, lintels and padstones."],
    ],
    takeaway: "A short list of open items on the drawing avoids questions from site later.",
  }),
  br(2, {
    title: "House remodel with rear extension",
    question: "How do the structural alterations, new floors and new roof come together in one set?",
    brief: "A 17-sheet Building Regulations set at Rev B, coordinated with the structural calculations (Structural Calculation, Project 4).",
    steps: [
      ["Plans", "Drew existing and proposed floor plans with the structural alterations."],
      ["Construction", "Detailed a suspended timber floor and a warm flat roof with roof lanterns."],
      ["Safety", "Prepared fire safety and ventilation plans."],
    ],
    takeaway: "Drawing and calculation references must match exactly, sheet by sheet.",
  }),
  br(3, {
    title: "Ground floor alterations",
    question: "What changes on the ground floor, and what is demolished?",
    brief: "A 10-sheet draft set showing existing, demolition and proposed layouts.",
    steps: [
      ["Existing", "Drew the existing layout from survey information."],
      ["Demolition", "Marked walls and elements to be removed."],
      ["Proposed", "Drew the proposed layout ready for detailing."],
    ],
    takeaway: "A clear demolition plan is the base for both the structural design and the Building Regulations details.",
  }),
  br(4, {
    title: "Two-storey side extension and chimney removal",
    question: "Can one set of A3 sheets show every Building Regulations detail for the extension?",
    brief:
      "A 16-sheet set at Rev C: floor plans and details, foundations, roof, chimney removal, elevations, window and door details, sections, structural key plans, fire safety, ventilation and drainage.",
    steps: [
      ["Foundations and drainage", "Detailed the foundations, including drains passing near foundations."],
      ["Building fabric", "Detailed wall, floor and roof build-ups, eaves and openings."],
      ["Fire and structure", "Prepared the fire safety and ventilation plan and the structural key plans."],
    ],
    takeaway: "A drawing register on the first sheet makes a 16-sheet set easy to check.",
  }),
  br(5, {
    title: "Single-storey rear extension",
    question: "How is the extension built, from foundation to roof?",
    brief: "A 14-sheet set including 3D cut-away foundation details, strapping details and specification notes.",
    steps: [
      ["Plans and sections", "Drew the proposed plans, the section and the flat roof layout."],
      ["Details", "Prepared 3D cut-away foundation and floor details and the lateral restraint strapping."],
      ["Specification", "Wrote the specification notes against the Approved Documents."],
    ],
    takeaway: "A 3D cut-away explains a foundation detail faster than a written note.",
  }),

  // ---------------- Quantity surveying ----------------
  qs(1, {
    title: "Sports ground soft landscaping",
    question: "What quantities does a contractor need to price the soft landscaping?",
    brief: "A tender take-off of trees, woodland and shrub planting, grass seeding, wildflower meadow and topsoil, revised after the client's review comments.",
    steps: [
      ["Scale check", "Calibrated in Bluebeam and checked against the drawing scale bar and standard parking bay sizes."],
      ["Measure", "Counted 18 trees by species, measured 5 woodland beds, shrub beds at 450 mm topsoil and grass at 150 mm."],
      ["Review", "Answered each review comment in a checklist and restyled the take-off sheet as requested."],
    ],
    takeaway: "Always check the scale against a known size, not against a pitch whose size can vary.",
  }),
  qs(2, {
    title: "College ground beams",
    question: "How much excavation and concrete is in the ground beams?",
    brief: "A take-off of 252 m of reinforced concrete ground beam in three section types, with sections, rebar and query sheets.",
    steps: [
      ["Lengths", "Measured Type A 47.0 m, Type B 77.4 m and Type C 127.6 m."],
      ["Volumes", "Built excavation, disposal, blinding and concrete volumes from the section areas."],
      ["Checks", "Scaled lengths agreed with figured dimensions to within 0.2%, and a scale mismatch on two elevations was raised as a query."],
    ],
    takeaway: "Comparing scaled and figured lengths is a quick way to catch a wrong viewport scale.",
  }),
  qs(3, {
    title: "Residential courtyard external works",
    question: "What does it cost to finish a courtyard of about 1,080 m²?",
    brief: "Five drawings measured: paving, boundaries, planting, soil build-ups, lighting and water points.",
    steps: [
      ["Areas", "Measured paving and soft landscape by type, with the site boundary for reference."],
      ["Counts", "Counted 24 trees, checked against the irrigation drawing, and 15 light fittings."],
      ["BoQ", "Built a measured Bill of Quantities with rate and amount columns ready for pricing."],
    ],
    takeaway: "Cross-checking counts between drawings catches items missing from one sheet.",
  }),
  qs(4, {
    title: "Listed church re-ordering: groundworks",
    question: "What groundworks are needed under the new floors and landscaping?",
    brief: "A tender take-off of floor constructions, hard landscaping dig and sub-base, and drainage.",
    steps: [
      ["Floors", "Measured beam-and-block and insulated floor build-ups by area."],
      ["External works", "Measured dig, sub-base and drainage runs."],
      ["Queries", "Issued tender queries and an assumptions sheet alongside the measured BoQ."],
    ],
    takeaway: "Stating every depth assumption lets the volumes be updated quickly.",
  }),
  qs(5, {
    title: "Cottage and lodge: groundworks and drainage",
    question: "How much drainage and external work is there around two existing buildings?",
    brief: "A measured BoQ for drainage, trenches and external works, with a flags sheet and assumptions.",
    steps: [
      ["Drainage", "Measured new trenches by surface type and 190.75 m of existing drain to survey."],
      ["Scales", "Checked each sheet against its scale bar and flagged the one without a bar."],
      ["Flags", "Recorded 17 flags and the assumptions for pricing."],
    ],
    takeaway: "A trench under paving costs more than one under grass, so trenches are measured by surface.",
  }),
  qs(6, {
    title: "Studio building: lower ground drainage",
    question: "What drainage diversions and new runs are needed below the ground floor?",
    brief: "A drainage take-off with a summary, a trench schedule and notes.",
    steps: [
      ["Runs", "Measured new and diverted drain runs from the drainage layout and sections."],
      ["Trenches", "Built a trench schedule with depths and widths."],
      ["Notes", "Listed the assumptions and exclusions."],
    ],
    takeaway: "A separate trench schedule makes the excavation quantities easy to price.",
  }),
  qs(7, {
    title: "School building, phase 2",
    question: "Can a complete substructure and superstructure take-off be traced back to each drawing?",
    brief: "A take-off across 11 engineer's drawings: drainage, external works, foundations, ground slab, retaining walls, superstructure, lintels and masonry.",
    steps: [
      ["Substructure", "Measured foundations, ground slab and retaining walls."],
      ["Superstructure", "Measured superstructure plans, lintels, masonry and M&E lintels."],
      ["Summary", "Built one summary sheet with a tab for each drawing."],
    ],
    takeaway: "One tab per drawing keeps a large take-off easy to check.",
  }),
  qs(8, {
    title: "Drainage channel re-grade",
    question: "How much material has to be excavated to re-grade an open channel?",
    brief: "An earthworks take-off for re-grading a drainage channel next to a lorry park.",
    steps: [
      ["Sections", "Measured cross-section areas at six sections along the channel."],
      ["Volume", "Calculated the cut volume by average end area: 292.5 m³."],
      ["Assumptions", "Stated how the ends and the outfall were treated."],
    ],
    takeaway: "Average end area is quick and accurate when the sections are evenly spaced.",
  }),

  // ---------------- Site inspection reports ----------------
  si(1, {
    title: "General visual inspection",
    question: "Are there signs of structural movement anywhere in the house?",
    brief: "A 10-page report on the dining room, kitchen, bedrooms and bathroom, with findings and recommendations.",
    steps: [
      ["Inspection", "Recorded the condition of each room and elevation."],
      ["Discussion", "Separated cosmetic cracking from cracking that indicates movement."],
      ["Advice", "Gave recommendations for repair or monitoring."],
    ],
    takeaway: "Describing every room, even where nothing was found, shows the inspection was complete.",
  }),
  si(2, {
    title: "Cracking to an extension, paving and first floor",
    question: "What is causing the cracking, and is it ongoing?",
    brief: "A 34-page report covering the extension, external paving, the first floor and the garage, with a cost estimate.",
    steps: [
      ["Observations", "Recorded cracking by location, referenced to photographs."],
      ["Discussion", "Linked the external cracks to rainwater discharge and possible tree influence."],
      ["Recommendations", "Recommended a trial excavation, drainage works and repairs, with a general cost estimate."],
    ],
    takeaway: "Cracks next to each other can have different causes, and each needs its own explanation.",
  }),
  si(3, {
    title: "Cracking to rendered walls and openings",
    question: "Why are the render and openings cracking, and is underpinning needed?",
    brief: "A 40-page report on the side elevation, ground and first floors, boxed-in downstands and the external render.",
    steps: [
      ["Observations", "Recorded cracking at the window cill and door opening, and in the ceilings."],
      ["Discussion", "Assessed differential movement against local defects."],
      ["Recommendations", "Set out a foundation investigation before any decision on underpinning, plus render and damp repairs."],
    ],
    takeaway: "Underpinning is recommended only after a trial pit confirms the cause.",
  }),
  si(4, {
    title: "Condition survey of a precast panel house",
    question: "Is a 1960s/70s precast concrete panel house structurally sound?",
    brief: "A 31-page report on the construction type, panel joints, patch repairs, foundations and the roof space.",
    steps: [
      ["Construction", "Identified the precast panel system and inspected the joints."],
      ["Observations", "Recorded the internal cracking and the external store."],
      ["Advice", "Recommended durability checks, monitoring and maintenance."],
    ],
    takeaway: "With system-built houses, identifying the construction type comes first.",
  }),
  si(5, {
    title: "Pre-design inspection for an extension",
    question: "What must the designer know before an extension and chimney breast removal?",
    brief: "A 20-page report rating each element (Satisfactory / Attention / Design item), with an action plan.",
    steps: [
      ["Ratings", "Rated each element so the condition is clear at a glance."],
      ["Implications", "Explained what each finding means for the proposed works."],
      ["Action plan", "Listed a trial pit, party wall checks, Party Wall notices and an asbestos check."],
    ],
    takeaway: "A one-page summary at the front makes a long report usable.",
  }),
  si(6, {
    title: "Inspection during renovation",
    question: "Is the house plumb, and where is the new steel beam?",
    brief: "A 15-page report with spirit-level checks of verticality and the location of a steel beam.",
    steps: [
      ["Checks", "Recorded verticality checks on the walls."],
      ["Beam", "Recorded where the steel beam is and how it is arranged."],
      ["Recommendations", "Advised on the remaining works."],
    ],
    takeaway: "Simple measurements on site support a visual inspection.",
  }),
  si(7, {
    title: "Pre-purchase inspection after a RICS Level 3 survey",
    question: "Are the defects raised in the purchaser's survey structural?",
    brief: "A 71-page report answering each point raised in the survey, with photographic and video-still appendices.",
    steps: [
      ["Observations", "Recorded the elevations, a large ceiling crack, the chimney breasts, the openings and the roof space."],
      ["Response", "Answered each matter raised in the survey report directly."],
      ["Recommendations", "Gave recommendations and provisional allowances for repairs before exchange of contracts."],
    ],
    takeaway: "A purchaser needs a direct answer to each question raised in their survey.",
  }),
  si(8, {
    title: "Roof inspection",
    question: "Are the roof timbers and covering in good condition?",
    brief: "A 30-page report on the roof structure, sheeting, edge gaps, insulation and ceilings below.",
    steps: [
      ["Timbers", "Recorded the condition and bearings of the roof timbers."],
      ["Covering", "Recorded the sheeting and the gaps at the roof edges."],
      ["Safety", "Flagged presumed asbestos-containing material and the precautions needed."],
    ],
    takeaway: "Health and safety notes belong in the report, not only the structural findings.",
  }),
  si(9, {
    title: "Structural alterations in progress",
    question: "Is a newly installed steel beam properly supported?",
    brief: "A 52-page report on the removed wall, the beam bearings, the temporary works, cracking elsewhere and ground conditions.",
    steps: [
      ["Beam", "Recorded the new beam, its bearings and the temporary support."],
      ["Building", "Recorded the cracking elsewhere, the walls and the floors."],
      ["Recommendations", "Set out the checks needed before the works are finished."],
    ],
    takeaway: "The bearings decide whether a beam performs as designed.",
  }),
  si(10, {
    title: "Front bay window support",
    question: "Can a replacement window frame carry the brickwork above the bay?",
    brief: "A 13-page report on the two-storey front bay and the brickwork carried by the ground floor window frame.",
    steps: [
      ["Bay", "Confirmed the bay is upright and plumb."],
      ["Brickwork", "Assessed the three courses above the window and the load check."],
      ["Specification", "Set the conditions the replacement windows must meet before ordering."],
    ],
    takeaway: "When a frame carries brickwork, the window specification becomes a structural decision.",
  }),
];

export const slug = (p: Project) => `${p.kind}-${String(p.num).padStart(2, "0")}`;
