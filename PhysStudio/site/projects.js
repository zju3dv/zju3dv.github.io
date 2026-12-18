// Each clip lists its file stem, caption, optional external source and optional X post.
// Without an override the MP4 comes from zju3dv/PhysStudio on GitHub.
const projects = [
  {
    "id": "physskin",
    "title": "PhysSkin",
    "venue": "CVPR 2026 Highlight",
    "description": "Neural skinning turns static 3D shapes into deformable objects that respond to contact in real time.",
    "clips": [
      [
        "animation",
        "Real-time animation",
        "https://raw.githubusercontent.com/huahuo359/open_access_assets/main/PhysSkin-CVPR2026/animation.mp4",
        "https://x.com/peterchencyc/status/2063392233886503306"
      ],
      [
        "nedo",
        "PhysSkin × NeDO",
        null,
        "https://x.com/huahuo359/status/2132720538992947387"
      ],
      [
        "the-tide-room",
        "The Tide Room",
        "https://video.twimg.com/amplify_video/2133017006836502528/vid/avc1/1280x720/ToqNto9-9OdIgSQW.mp4",
        "https://x.com/huahuo359/status/2133021324213997801/video/1"
      ]
    ],
    "group": "Motion",
    "reference": "https://arxiv.org/abs/2603.23194",
    "homepage": "https://zju3dv.github.io/PhysSkin/",
    "code": "https://github.com/zju3dv/PhysSkin",
    "icon": "physskin"
  },
  {
    "id": "neuralcut",
    "title": "NeuralCut",
    "venue": "ICLR 2027",
    "description": "NeuralCut uses PhysSkin-style reduced-order simulation for real-time cutting of deformable objects.",
    "clips": [
      [
        "video_fruit_cut2",
        "Multi-object cutting",
        "https://raw.githubusercontent.com/huahuo359/open_access_assets/main/NeuralCut/videos/video_fruit_cut2.mp4"
      ],
      [
        "video_character_cut",
        "Character cutting",
        "https://raw.githubusercontent.com/huahuo359/open_access_assets/main/NeuralCut/videos/video_character_cut.mp4"
      ],
      [
        "video_curved_cut",
        "Curved cutting",
        "https://raw.githubusercontent.com/huahuo359/open_access_assets/main/NeuralCut/videos/video_curved_cut.mp4"
      ]
    ],
    "group": "Motion",
    "reference": "https://openreview.net/forum?id=45wFFQOeSK",
    "homepage": "https://zju3dv.github.io/NeuralCut/",
    "code": "https://github.com/zju3dv/NeuralCut",
    "icon": "neuralcut"
  },
  {
    "id": "megas",
    "title": "MeGAS",
    "venue": "ECCV 2026",
    "description": "A moving heat source melts and refreezes objects in a 3D Gaussian scene.",
    "clips": [
      [
        "bidirectional_phase",
        "Melting and solidification"
      ],
      [
        "Icecream",
        "Ice cream · Extreme melting",
        "https://zju3dv.github.io/MeGAS/sources/videos/Exp/Object-Melting/Icecream.mp4"
      ],
      [
        "Kitchen",
        "Thermal editing · Kitchen",
        "https://zju3dv.github.io/MeGAS/sources/videos/Exp/Scene-Demo/Kitchen.mp4"
      ]
    ],
    "group": "Heat",
    "reference": "https://arxiv.org/abs/2606.23455",
    "homepage": "https://zju3dv.github.io/MeGAS/",
    "code": "https://github.com/zju3dv/MeGAS",
    "icon": "megas"
  },
  {
    "id": "diffwind",
    "title": "DiffWind",
    "venue": "ICLR 2026",
    "description": "A differentiable simulator couples air and soft objects to recover wind-driven motion from video.",
    "clips": [
      [
        "potted_plant_view0",
        "Potted plant",
        "https://raw.githubusercontent.com/zju3dv/DiffWind/main/media/results/potted_plant_view0.mp4"
      ],
      [
        "sweater_view0",
        "Sweater",
        "https://raw.githubusercontent.com/zju3dv/DiffWind/main/media/results/sweater_view0.mp4"
      ],
      [
        "flag_view0",
        "Flag",
        "https://raw.githubusercontent.com/zju3dv/DiffWind/main/media/results/flag_view0.mp4"
      ]
    ],
    "group": "Fluids",
    "reference": "https://arxiv.org/abs/2603.09668",
    "homepage": "https://zju3dv.github.io/DiffWind/",
    "code": "https://github.com/zju3dv/DiffWind",
    "icon": "diffwind"
  },
  {
    "group": "Materials",
    "id": "anisompm",
    "title": "AnisoMPM",
    "description": "The direction of the fibers determines how each piece tears.",
    "reference": "https://joshuahwolper.com/anisompm",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/anisompm/README.md",
    "clips": [
      [
        "pork",
        "Dongpo Pork"
      ],
      [
        "meat",
        "Beef"
      ],
      [
        "orange",
        "Orange Slice"
      ]
    ],
    "icon": "anisompm"
  },
  {
    "group": "Materials",
    "id": "dynamic_duo",
    "title": "Dynamic Duo",
    "description": "Finite elements and material points couple flexible solids to flowing matter.",
    "reference": "https://doi.org/10.1145/3641519.3657449",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/dynamic_duo/README.md",
    "clips": [
      [
        "honey",
        "Honey on Chintz"
      ],
      [
        "sand",
        "Colored Sand"
      ],
      [
        "boat",
        "Bronze Launch"
      ]
    ],
    "icon": "dynamic-duo"
  },
  {
    "group": "Materials",
    "id": "power_plastics",
    "title": "Power Plastics",
    "description": "Foam deforms as neighboring bubbles exchange thin films.",
    "reference": "https://doi.org/10.1145/3618344",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/power_plastics/README.md",
    "clips": [
      [
        "letters",
        "Bubble Letters"
      ],
      [
        "flush",
        "Water and Foam"
      ],
      [
        "palm",
        "Dropping Bubbles"
      ]
    ],
    "icon": "power-plastics"
  },
  {
    "group": "Materials",
    "id": "water_sand",
    "title": "Water + Sand",
    "description": "Water carries grains away from a dam, a sandcastle and a sediment bed.",
    "reference": "https://lwkobe.github.io/papers/XWYDL2026/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/water_sand/README.md",
    "clips": [
      [
        "breach",
        "Sand dam"
      ],
      [
        "sediment",
        "Sedimentation"
      ],
      [
        "castle",
        "Sandcastle"
      ]
    ],
    "icon": "water-sand"
  },
  {
    "group": "Fluids",
    "id": "melp_thin_film",
    "title": "Thin-Film Bubbles",
    "description": "Changes in film thickness shift the bands of color across a moving bubble.",
    "reference": "https://yitongdeng.github.io/MELP_Project.github.io/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/melp_thin_film/README.md",
    "clips": [
      [
        "giant_recoil",
        "Giant Bubble Recoil"
      ],
      [
        "driven_bubble",
        "Breathing Bubble"
      ],
      [
        "bubble_collision",
        "Bubble Collision"
      ]
    ],
    "icon": "thin-film-bubbles"
  },
  {
    "group": "Fluids",
    "id": "implicit_mixture",
    "title": "Multi-fluid",
    "description": "Liquids mix, separate and diffuse as their densities and velocities change.",
    "reference": "https://doi.org/10.1145/3610548.3618215",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/implicit_mixture/README.md",
    "clips": [
      [
        "tea_brewing",
        "Tea brewing"
      ],
      [
        "density_inversion",
        "Density inversion"
      ],
      [
        "chromatic_collision",
        "Chromatic collision"
      ]
    ],
    "icon": "multi-fluid"
  },
  {
    "group": "Fluids",
    "id": "surface_tension",
    "title": "Capillary Contact",
    "description": "Surface tension holds objects afloat and draws them together.",
    "reference": "https://arxiv.org/abs/2105.08471",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/surface_tension/README.md",
    "clips": [
      [
        "orchard",
        "Miniature orchard"
      ],
      [
        "capillary_cluster",
        "Capillary cluster"
      ],
      [
        "paperclips",
        "Paperclips"
      ]
    ],
    "icon": "capillary-contact"
  },
  {
    "group": "Fluids",
    "id": "smoke_splats",
    "title": "Smoke Splats",
    "description": "Moving 3D Gaussians trace smoke around obstacles and through colliding jets.",
    "reference": "https://taoningxiao.github.io/lagrangiansplats/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/smoke_splats/README.md",
    "clips": [
      [
        "suzanne",
        "Suzanne"
      ],
      [
        "sphere",
        "Sphere"
      ],
      [
        "biplume",
        "Biplume"
      ]
    ],
    "icon": "smoke-splats"
  },
  {
    "group": "Fluids",
    "id": "gaussian_splashing",
    "title": "Gaussian Splashing",
    "description": "The same particles drive the motion of solids and liquids and render the splash.",
    "reference": "https://gaussiansplashing.github.io/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/gaussian_splashing/README.md",
    "clips": [
      [
        "liquify",
        "Liquefy"
      ],
      [
        "wave",
        "Wave"
      ],
      [
        "plunge",
        "Plunge"
      ]
    ],
    "icon": "gaussian-splashing"
  },
  {
    "group": "Heat",
    "id": "ice_melting",
    "title": "Ice Melting",
    "description": "Heat moves through ice as meltwater runs across its surface.",
    "reference": "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1467-8659.2010.01810.x",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/ice_melting/README.md",
    "clips": [
      [
        "cubes",
        "Ice cubes"
      ],
      [
        "arch",
        "Thawing arch"
      ],
      [
        "bunny",
        "Bunny"
      ]
    ],
    "icon": "ice-melting"
  },
  {
    "group": "Heat",
    "id": "ice_solidification",
    "title": "Ice Solidification",
    "description": "Ice grows outward from a cold surface into moving water.",
    "reference": "https://doi.org/10.1016/j.jcp.2004.11.039",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/ice_solidification/README.md",
    "clips": [
      [
        "cold_finger",
        "Cryogenic bloom"
      ],
      [
        "cascade",
        "Frozen cascade"
      ],
      [
        "ice_cast",
        "Frozen star"
      ]
    ],
    "icon": "ice-solidification"
  },
  {
    "group": "Heat",
    "id": "lava_gs",
    "title": "LavaGS",
    "description": "Molten rock cools and forms a crust as it flows over uneven ground.",
    "reference": "https://www.cs.ucr.edu/~craigs/papers/2014-melting/paper.pdf",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/lava_gs/README.md",
    "clips": [
      [
        "zohar",
        "Zohar canyon"
      ],
      [
        "lands_end",
        "Land's End cliff"
      ],
      [
        "calico",
        "Calico"
      ]
    ],
    "icon": "lavags"
  },
  {
    "group": "Heat",
    "id": "firex_gs",
    "title": "Fire-X GS",
    "description": "Water cools burning surfaces, leaving a layer of char behind.",
    "reference": "https://helgewrede.github.io/firex/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/firex_gs/README.md",
    "clips": [
      [
        "firewoods",
        "Firewoods"
      ],
      [
        "playground",
        "Playground"
      ],
      [
        "bonsai",
        "Bonsai"
      ]
    ],
    "icon": "fire-x-gs"
  },
  {
    "group": "Weather",
    "id": "thunder_gs",
    "title": "ThunderGS",
    "description": "An electric field guides branching lightning from the clouds to the ground.",
    "reference": "https://jonathank.de/research/paper/Herrera2025_thunderstruck.pdf",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/thunder_gs/README.md",
    "clips": [
      [
        "firewoods",
        "Firewoods"
      ],
      [
        "zohar",
        "Zohar"
      ],
      [
        "train",
        "Train"
      ]
    ],
    "icon": "thundergs"
  },
  {
    "group": "Weather",
    "id": "storm_gs",
    "title": "StormGS",
    "description": "Rotating air lifts dust, spray and rain over different terrain.",
    "reference": "https://computationalsciences.org/publications/amador-herrera-2024-cyclogenesis.html",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/storm_gs/README.md",
    "clips": [
      [
        "playground",
        "Playground"
      ],
      [
        "lands_end",
        "Land’s End"
      ],
      [
        "calico",
        "Calico"
      ]
    ],
    "icon": "stormgs"
  },
  {
    "group": "Weather",
    "id": "snowy_gs",
    "title": "SnowyGS",
    "description": "Wind carries snowflakes across a scene as snow builds up on surfaces.",
    "reference": "https://alexey.stomakhin.com/research/snow.html",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/snowy_gs/README.md",
    "clips": [
      [
        "playground",
        "Playground"
      ],
      [
        "firewoods",
        "Firewoods"
      ],
      [
        "train",
        "Train"
      ]
    ],
    "icon": "snowygs"
  },
  {
    "group": "Weather",
    "id": "rainy_gs",
    "title": "RainyGS",
    "description": "Raindrops leave splashes, ripples and reflections on the ground.",
    "reference": "https://pku-vcl-geometry.github.io/RainyGS/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/rainy_gs/README.md",
    "clips": [
      [
        "playground",
        "Playground"
      ],
      [
        "firewoods",
        "Firewoods"
      ],
      [
        "train",
        "Train"
      ]
    ],
    "icon": "rainygs"
  },
  {
    "group": "Motion",
    "id": "robot_pouring",
    "title": "Robot Pouring",
    "description": "A robot arm controls a stream of water by tilting a cup.",
    "reference": "https://mujoco.readthedocs.io/en/stable/mjwarp/index.html",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/robot_pouring/README.md",
    "clips": [
      [
        "flower",
        "Gentle Watering"
      ],
      [
        "basin",
        "Basin Transfer"
      ],
      [
        "precision",
        "Precision Pour"
      ]
    ],
    "icon": "robot-pouring"
  },
  {
    "group": "Motion",
    "id": "enlivening_gs",
    "title": "EnliveningGS",
    "description": "Simulated muscles let Gaussian objects move through contact with the ground.",
    "reference": "https://gapszju.github.io/EnliveningGS/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/enlivening_gs/README.md",
    "clips": [
      [
        "bread",
        "Hopping bread"
      ],
      [
        "wolf",
        "Turning wolf"
      ],
      [
        "vasedeck",
        "Dancing vase"
      ]
    ],
    "icon": "enliveninggs"
  },
  {
    "group": "Fields",
    "id": "black_holes",
    "title": "Black Holes",
    "description": "Gravity bends light around one or two black holes, forming arcs and rings.",
    "reference": "https://ebruneton.github.io/black_hole_shader/paper.pdf",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/black_holes/README.md",
    "clips": [
      [
        "corona",
        "The Last Orbit"
      ],
      [
        "caustic",
        "Einstein Crossing"
      ],
      [
        "binary",
        "Mutual Eclipse"
      ]
    ],
    "icon": "black-holes"
  },
  {
    "group": "Fields",
    "id": "magnetic_rigid",
    "title": "Magnetic Rigid Bodies",
    "description": "Magnetic forces turn compass needles, move metal parts and hold them together.",
    "reference": "https://doi.org/10.1111/cgf.15185",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/magnetic_rigid/README.md",
    "clips": [
      [
        "compass_garden",
        "Field of Needles"
      ],
      [
        "magnetic_globe",
        "Magnetic Cabinet"
      ],
      [
        "magnetic_crane",
        "Electromagnetic Foundry"
      ]
    ],
    "icon": "magnetic-rigid-bodies"
  },
  {
    "group": "Fields",
    "id": "magnetic_mpm",
    "title": "Magnetic MPM",
    "description": "A magnetic field deforms soft solids and draws a viscous liquid toward a magnet.",
    "reference": "https://binwangbfa.github.io/publication/siga21_mpm/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/magnetic_mpm/README.md",
    "clips": [
      [
        "ferrofluid",
        "Ferrofluid"
      ],
      [
        "magnetic_bread",
        "Magnetic bread"
      ],
      [
        "magnetic_wolf",
        "Magnetic wolf"
      ]
    ],
    "icon": "magnetic-mpm"
  },
  {
    "group": "Nature",
    "id": "anthesis",
    "title": "Anthesis",
    "description": "Water uptake drives petal growth and bending as each flower opens.",
    "reference": "https://yuegao.me/lsm/",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/anthesis/README.md",
    "clips": [
      [
        "lily",
        "Stargazer Lily"
      ],
      [
        "rose",
        "Coral Rose"
      ],
      [
        "dahlia",
        "Sunset Dahlia"
      ]
    ],
    "icon": "anthesis"
  },
  {
    "group": "Nature",
    "id": "rhizomorph",
    "title": "Tree & Root Growth",
    "description": "Branches reach for light while roots spread through the soil in search of water.",
    "reference": "https://storage.googleapis.com/pirk.io/projects/rhizomorph/index.html",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/rhizomorph/README.md",
    "clips": [
      [
        "oak_taproot",
        "Oak"
      ],
      [
        "maple_heart",
        "Maple"
      ],
      [
        "birch_lateral",
        "Birch"
      ]
    ],
    "icon": "rhizomorph"
  },
  {
    "group": "Nature",
    "id": "windy_trees",
    "title": "Windy Trees",
    "description": "Airflow traces the paths of gusts through bending branches.",
    "reference": "https://storage.googleapis.com/pirk.io/projects/windy_trees/index.html",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/windy_trees/README.md",
    "clips": [
      [
        "oak_taproot",
        "Oak"
      ],
      [
        "maple_heart",
        "Maple"
      ],
      [
        "birch_lateral",
        "Birch"
      ]
    ],
    "icon": "windy-trees"
  },
  {
    "group": "Nature",
    "id": "plant_wilting",
    "title": "Plant Wilting",
    "description": "Leaves lose stiffness and droop as water drains from the plant.",
    "reference": "https://dl.acm.org/doi/10.1145/3610548.3618218",
    "code": "https://github.com/zju3dv/PhysStudio/blob/main/plant_wilting/README.md",
    "clips": [
      [
        "potted_plant",
        "Potted Plant"
      ],
      [
        "ficus",
        "Ficus"
      ],
      [
        "alocasia",
        "Alocasia"
      ]
    ],
    "icon": "plant-wilting"
  }
];
