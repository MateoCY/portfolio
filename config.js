// ============================================================
//  PORTFOLIO CONFIG — Edit everything here!
//  Changes here automatically update across all pages.
// ============================================================

const PORTFOLIO = {

  // --- Personal Info ---
  name: "Mateo Castano Yepes",
  title: "Mechanical Engineering - UofT",
  tagline: "Leaving things a bit better than I found them",
  profilePhoto: "assets/IMG_0735.jpeg", // Replace with your photo path
  aboutText: `I'm a Second-year Engineering student at the University of Toronto, passionate about mechanical design, simulation and process improvement. 
  I recently returned from a hands on manufacturing internship in Melbourne Australia, one of the best industry learning experiences I've had so far. Currently I am in a leadership
  role at a STEM based summer camp while helping build Space Copy through a remote mechanical engineering internship. 
  I'm based in Kitchener/Toronto, Ontario and always open to discussing future opportunities.
  <br><br>
  Besides work I love playing volleyball, going snowboarding, the gym, and travelling!`,

  // --- Social Links (leave blank "" to hide) ---
  social: {
    email: "m.castanoyepes@hotmail.com",
    github: "",
    linkedin: "https://linkedin.com/in/mateo-cy",
    twitter: "",
    instagram: "", // leave empty to hide
    dribbble: "",
  },

  // --- Experience Items ---
  // Add/remove objects in this array to add/remove experience entries
  experience: [
    {
      id: "exp2",
      company: "SH Engineering",
      role: "Precast Manufacturing Engineer Intern",
      period: "May 2026 – July 2026",
      location: "Melbourne, AU",
      photo: "assets/Precast_img.png",
      summary: "Helped improve the precast manufacturing process for two major Australian tunneling projects.",
      details: `At SH Engineering I joined a team of Civil and Mechanical engineers producing the tunnel lining for two Australian tunnels. 
        These infrastructure improvements were for tier 1 construction companies such as Acciona, CPB Contractors, and Ghella. 
        I took on a variety of responsibilities including CAD modelling, process improvement, data analysis and quality inspections. 
        <br><br>
        Key achievements:
        <ul>
          <li>Developed two detailed 15+ page engineering proposals for overall production improvements and increased storage</li>
          <li>Conducted a bottleneck analysis on the carousel production, identifying main areas for improvement</li>
          <li>Designed an in-line gas monitoring system for a gas vaporizer, equipped with gas cooling and PLC integration</li>
        </ul>`,
      tags: ["SolidWorks", "AutoCAD", "Excel", "Technical Writing"],
    },
    {
      id: "exp1",
      company: "Space Copy",
      role: "Mechanical Engineer Intern",
      period: "June 2026 – September 2026",
      location: "Remote",
      photo: "assets/Space_Copy.png",
      summary: "Space Copy is a lunar additive manufacturing startup that leverages ISRU to bring infrastructure in the hardest places to reach through a phase 2 NASA contract.",
      details: `Contributed to the growth of Space Copy through designing various build plate subsystems in SolidWorks, materials research for optimal adhesion of lunar regolith, 
      and rendering the 3D printer model using Blender..
        <br><br>
        More info to be added.`,
      tags: ["SolidWorks", "Blender", "Ansys", "Research", "Technical Writing"],
    },
    {
      id: "exp3",
      company: "BrickWorks Academy",
      role: "Health & Safety Coordinator",
      period: "July 2026 – August 2026",
      location: "Waterloo, ON",
      photo: "assets/BWA.jpg",
      summary: "Supervising a summer camp of 30+ kids, helping teach STEM concepts such as CAD, Lego robotics, 3D printing and Video production/editing",
      details: `More info to be added.`,
      tags: ["Product Design", "CAD", "Robotics", "Mentoring"],
    },
  ],

  // --- Project Items ---
  projects: [
    {
      id: "proj11",
      title: "Right Angle Gearbox Design",
      category: "Course Project",
      photo: "assets/Gearbox.png",
      summary: "A fully 3D printed 3:1 reduction gearbox modelled in SolidWorks.",
      details: `For my final dissection project as a part of MIE243 - Mechanical Engineering Design course, our team of four designed and 3D-printed a right-angle gearbox with a 3:1 speed reduction and 20 mm vertical offset. 
      I designed and modeled the gearbox and housing in SolidWorks, applying DFA principles to allow for intuitive assembly by a TA unfamiliar with the design in under 2 minutes, well below the 10 minute goal. The design
      also had to allow for 3D printing under 6 hours for all components, making DFM an important factor as well. We iterated upon the design to meet this constraint by splitting the casing into 2 pieces and adding pockets to the largest spur gear.
      When tested by the TA, the gearbox exhibited the correct gear ratio and succesfully transmitted the input of a standard hand drill at full speed for over 2 minutes without any component damage, surpassing the 30s goal.`,
      link: "",
      tags: ["3D Printing", "Solidworks", "Gearbox Design"],
    },
    {
      id: "proj10",
      title: "Electric Screwdriver",
      category: "Course Project",
      photo: "assets/Screwdriver.png",
      summary: "Designed a locking button mechanism for an electric screwdriver in SolidWorks.",
      details: `For my fourth dissection project as a part of MIE243 - Mechanical Engineering Design course, we were instructed with modelling the 2 stage planetary gear train from
      an electric screwdriver, then modifying the components as needed and designed a mechanism to lock rotation of the output shaft. 
      As a part of a team of 4 I took precise measurements of gears and the casing using calipers and designed the locking button mechanism. I added this mechanism to the assembly and modified the 
      housing and shaft as needed. My solution was a button held up in idle use by a spring that when pressed down, locked the shafts movement by pressing into one of four slots added on the output shaft.`,
      link: "",
      tags: ["Solidworks", "Engineering Design", "Calipers", "Design Iteration"],
    },
    {
      id: "proj9",
      title: "Can Opener Geartrain",
      category: "Course Project",
      photo: "assets/CanOpener.png",
      summary: "A right angled gear train with 3 gears and 1 worm gear modelled in SolidWorks.",
      details: `For my third dissection project as a part of MIE243 - Mechanical Engineering Design course, I modelled the gear train from a can opener mechanism in Solidworks.
      As a part of a team of 4 I took precise measurements of gears using calipers, modelled the gears using the Solidworks gear toolbox and created the assembly, leveraging gear mates to create a 
      20:1 gear reduction.`,
      link: "",
      tags: ["Solidworks", "Calipers", "Gears"],
    },
    {
      id: "proj0",
      title: "Jigsaw Mechanism Assembly",
      category: "Course Project",
      photo: "assets/Jigsaw.png",
      summary: "A scotch-yoke mechanism used in jigsaws modelled in SolidWorks.",
      details: `For my second dissection project as a part of MIE243 - Mechanical Engineering Design course, I modelled the scotch-yoke mechanism from a jigsaw in SolidWorks.
      As a part of a team of 4 I took precise measurements of components using calipers and created the assembly, leveraging mates to maintain kinematic accuracy.`,
      link: "",
      tags: ["Solidworks", "Calipers", "Assembly"],
    },
    {
      id: "proj1",
      title: "Pneumatic Engine",
      category: "Supplementary Course Project",
      photo: "assets/Engine.jpeg",
      summary: "A fully functional penumatic engine machined for the George Brown Introduction to Machining course.",
      details: `To further my technical skills and further understand the importance of DFM, I took part in the introductory machining course at George Brown Polytechnic.
      For 2 weekends, I learned how to use a mill, lathe, hand tools, and precision measurement tools in the machine shop. I machined and assembled the cylinder, piston, flywheel, and base 
      of the engine, passing the course and creating a fully functional, air powered engine.`,
      link: "",
      tags: ["Machining", "Engineering Applications", "Workshop"],
     },
     {
      id: "proj2",
      title: "Volleyball Setting Machine",
      category: "Current Personal Project",
      photo: "assets/VB_Launch.png",
      summary: "A turret style volleyball luancher I am currently in the process of designing.",
      details: `I am currently in the process of developing an original conceptual design for a volleyball setting machine. Throughout my 5 years of playing club volleyball, I always loved training at home, and found the most success through daily repetition.
      One of the most important skills for me was hitting/spiking, which also happens to be the hardest to train individually. You can toss balls to yourself, but nothing beats a real set. 
      <br><br>
      My solution to this is to make a machine that can shoot a volleyball in the air to practice at your own pace. Since this would mainly be used outside on grass or sand, I wanted to keep elextrical components to a minimum, including only a motor and necessary wiring/controls.
      My current solution to adding a delay between placing a ball and launching is to use a funnel with a helical rolling path to feed into the turret. The CAD design is nearly fully complete, equipped with a slider adjustment for different types of sets and
      a wheel to launch the ball. Next steps include 3D printing a scaled-down proof of concept, iterating on the design and choosing materials after structural analysis and deciding weight requirements.`,
      link: "",
      tags: ["Fusion360", "Ansys", "Prototype"],
    },
    {
      id: "proj3",
      title: "Small Business Growth Strategy Plan",
      category: "Riipen Labs Project",
      photo: "assets/Riipen.png",
      summary: "A growth strategy plan for a small business in Ontario, completed through the Riipen Labs program.",
      details: `As a participant in the Riipen Labs program, I collaborated with a group of 4 other students to create a growth strategy plan for 2nd Nature Safety, a small business in Ottawa, Ontario.
      Over a month along my studies, I researched relevant factors and technical considerations for growing the business. Me and my team complied our findings and reccommendation in a 15 slide presentation, providing 
      the client with a detailed plan to grow their customer base by 10x. This project helped me gain exposure to how small businesses operate and a cross-disciplinary approach to growing a business.`,
      link: "",
      tags: ["Research", "Qualitative Analysis", "Consulting"],
    },
    {
      id: "proj4",
      title: "4 Cylinder Engine Assembly",
      category: "Personal Project",
      photo: "assets/4Cyl.png",
      summary: "A functional 4 piston engine model, modelled in SolidWorks and simulated in Ansys to determine failure condition.",
      details: `I modelled a 4 piston engine assembly, using geometry and tolerances specified in a 2D technical drawing. I used CAD to model 4 separate parts for this assembly,
      maintaining consistency with specified dimensions and leveraging mates to maintain kinematic accuracy. To further my simulation knowledge, I performed FEA in Ansys on the crankshaft and connecting rod,
       determining potential failure conditions under high stress.`,
      link: "",
      tags: ["SolidWorks", "Ansys", "GD&T"],
    },
    {
      id: "proj5",
      title: "TriggerPredict",
      category: "Course Project",
      photo: "assets/TriggerPred.png",
      summary: "A clinical decision support system developed for IVF trigger timing in Mount Sinai Fertility Clinic, Toronto.",
      details: `For our APS112 design project, me and my teammates (Ahmed Faraz, April Huynh, Hui Ming Sun, and Ximena Saisho Garcia)
       were tasked with developing an algorithm to address trigger timing in In-Vitro Fertilization cyles. Over 4 months we dove deep into research on IVF and contributing factors,
       and went through a full engineering design process documented over 3 technical documents totalling 100+ pages.  
        <br><br>
        Eventually, we created TriggerPredict, an app that takes in relevant patient data and provides physicians with a 3rd opinion on whether or not a trigger medication should be administered,
        based entirely on research and data from dozens of new studies. TriggerPredict aims to validate the decisions of physicians and reduce conflict in complex cases.`,
      link: "",
      tags: ["Python", "HTML", "Project Management", "Locally Run Website"],
    },
    {
      id: "proj6",
      title: " UofT HPVDT",
      category: "Extracurricular Involvement",
      photo: "assets/HPVDT.jpg",
      summary: "In my first year at UofT, I joined HPVDT, a design team creating some of the worlds fastest vehicles powered fully by people.",
      details: `I contributed to multiple projects on this team, including a bicycle and a watercraft, capable of speeds many times faster than commercial human powered vehicles. 
        I assisted in carbon fibre layups, drivetrain fabrication and surface interactions. I also took part in CAD workshops, helping me gain working proficiency in SolidWorks.`,
      link: "",
      tags: ["Fabrication", "Composite Materials", "Solidworks"],
    },
    {
      id: "proj7",
      title: "High Park Accessibility Project",
      category: "Course Project",
      photo: "assets/HighPark.jpg",
      summary: "A project aimed at increasing accesibility between two high traffic points in High Park, Toronto.",
      details: `This was my first formal engineering design project! For the APS111 Course, me and my teammates were tasked with redesigning a trail in High Park for greater accessibility while prioritizing sustainability. 
        Over 4 months we went through a full engineering design process, creating 3 technical drawings for our chosen conceptual design. 
        To provide an optimal solution, we took into account primary objectives, stakeholder impact, and various constraints.`,
      link: "",
      tags: ["Fusion360", "Engineering Design", "Sustainability", "Universal Design"],
    },
    {
      id: "proj8",
      title: "FIRST Robotics - Reefscape",
      category: "Extracurricular Involvement",
      photo: "assets/FRC.png",
      summary: "I helped design and fabricate a multi-function robot for the FIRST Robotics Competition, 2024-25 season.",
      details: `For my grade 12 year, I was a member of Rockway Robotics (8089), a design team that creates original robots for a worldwide competition.
      I helped in the prototyping phase, fabricating and creating several potential designs before settling on the final form. I also aided in CAD modelling.
      We iterated on our design multiple times, ending up with an award-winning final design that placed the highest yet in provincials.`,
      link: "",
      tags: ["Onshape", "Prototyping", "Fabrication"],
    },
  ],

  // --- Contact Page Copy ---
  contactHeading: "Let's work together.",
  contactSubtext: `If you have any questions about my experience or just want to have a chat, feel free to reach out!`,
};
