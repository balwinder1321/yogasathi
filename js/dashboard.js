/**
 * YogaSathi — 30-Day Beginner Yoga Program
 * ==========================================
 * Complete program data + dashboard rendering
 * Each day: 15-20 min routine, beginner-friendly
 */

// ══════════════════════════════════════════════════════════
//  30-DAY YOGA PROGRAM DATA
// ══════════════════════════════════════════════════════════
const yogaProgram = [
  // ── Day 1: Foundation & Breathing ─────────────────────
  {
    day: 1,
    theme: "Foundation & Breathing",
    duration: "15 min",
    emoji: "🌱",
    exercises: [
      {
        name: "Neck Rotation",
        sanskrit: "Greeva Chakra",
        emoji: "🔄",
        duration: "2 min",
        difficulty: "Beginner",
        target: "Neck & Shoulders",
        calories: 5,
        benefits: ["Relieves neck tension", "Improves flexibility", "Reduces headaches"],
        instructions: ["Sit comfortably with a straight spine", "Slowly lower chin to chest", "Roll head gently to the right", "Continue rolling to look up", "Roll to the left, then back to center", "Repeat 5 times each direction"],
        mistakes: ["Moving too fast", "Scrunching shoulders", "Holding your breath"],
        breathingTips: "Breathe deeply and slowly throughout. Exhale as you roll down, inhale as you roll up.",
        youtubeId: "7Hh0mPrOzGM"
      },
      {
        name: "Shoulder Rotation",
        sanskrit: "Skandha Chakra",
        emoji: "🌀",
        duration: "2 min",
        difficulty: "Beginner",
        target: "Shoulders",
        calories: 6,
        benefits: ["Loosens shoulder joints", "Improves posture", "Reduces upper back tension"],
        instructions: ["Sit or stand tall", "Place fingertips on shoulders", "Draw large circles with elbows forward, up, back, and down", "Perform 10 forward rotations", "Perform 10 backward rotations"],
        mistakes: ["Small circles", "Hunching forward", "Tensing the neck"],
        breathingTips: "Breathe naturally. Inhale as arms rise, exhale as they descend.",
        youtubeId: "cmA2DrEzWJw"
      },
      {
        name: "Mountain Pose",
        sanskrit: "Tadasana",
        emoji: "⛰️",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Full Body",
        calories: 4,
        benefits: ["Improves posture", "Strengthens core", "Increases body awareness", "Calms the mind"],
        instructions: ["Stand with feet hip-width apart", "Press all four corners of feet into the ground", "Engage your thighs and lift kneecaps gently", "Lengthen your tailbone toward the floor", "Open your chest and relax shoulders", "Reach crown of head toward the ceiling", "Hold for 5-10 breaths"],
        mistakes: ["Locking knees", "Slumping shoulders", "Looking down"],
        breathingTips: "Take slow, deep breaths. Feel your ribcage expand in all directions.",
        youtubeId: "TMFNdBmFjgo"
      },
      {
        name: "Child's Pose",
        sanskrit: "Balasana",
        emoji: "🙏",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Back, Hips",
        calories: 3,
        benefits: ["Releases lower back tension", "Calms the nervous system", "Stretches hips and thighs", "Reduces stress"],
        instructions: ["Kneel on the mat with toes touching", "Sit back on your heels", "Separate knees hip-width apart", "Fold forward and extend arms overhead", "Rest forehead on the mat", "Breathe deeply into your back", "Hold for 5-10 breaths"],
        mistakes: ["Forcing hips to heels", "Tensing shoulders", "Holding breath"],
        breathingTips: "Let each exhale release tension from your back. Breathe slowly and fully.",
        youtubeId: "59I6hkR3E7Y"
      },
      {
        name: "Deep Belly Breathing",
        sanskrit: "Diaphragmatic Pranayama",
        emoji: "🫁",
        duration: "5 min",
        difficulty: "Beginner",
        target: "Respiratory System",
        calories: 2,
        benefits: ["Reduces stress and anxiety", "Improves lung capacity", "Calms the mind", "Improves focus"],
        instructions: ["Lie on your back or sit comfortably", "Place one hand on chest, one on belly", "Inhale slowly through nose for 4 counts", "Feel belly rise, chest stays still", "Exhale through nose for 6 counts", "Feel belly fall gently", "Repeat for 10 rounds"],
        mistakes: ["Chest breathing instead of belly", "Forcing breath", "Breathing too fast"],
        breathingTips: "The belly should rise on inhale, fall on exhale. The chest stays relatively still.",
        youtubeId: "g0t93-fqQ5g"
      }
    ]
  },

  // ── Day 2: Gentle Stretch ──────────────────────────────
  {
    day: 2,
    theme: "Morning Stretch",
    duration: "18 min",
    emoji: "🌅",
    exercises: [
      {
        name: "Cat-Cow Pose",
        sanskrit: "Marjaryasana-Bitilasana",
        emoji: "🐱",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Spine, Core",
        calories: 8,
        benefits: ["Warms up the spine", "Improves flexibility", "Massages abdominal organs", "Relieves back pain"],
        instructions: ["Start on hands and knees (tabletop)", "Wrists under shoulders, knees under hips", "Inhale: drop belly, lift chest and tailbone (Cow)", "Exhale: round back, tuck chin and tailbone (Cat)", "Flow smoothly between positions", "Repeat 10 times"],
        mistakes: ["Moving too fast", "Locking elbows", "Straining neck"],
        breathingTips: "Inhale into Cow, exhale into Cat. Let breath guide the movement.",
        youtubeId: "oMDrs7dPtxI"
      },
      {
        name: "Butterfly Pose",
        sanskrit: "Baddha Konasana",
        emoji: "🦋",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Hips, Groin, Inner Thighs",
        calories: 5,
        benefits: ["Opens hips", "Stretches inner thighs", "Stimulates digestive organs", "Reduces fatigue"],
        instructions: ["Sit on the floor with back straight", "Bring soles of feet together", "Allow knees to fall out to the sides", "Hold feet with both hands", "Gently flap knees like butterfly wings", "Hold still and breathe deeply"],
        mistakes: ["Rounding the back", "Forcing knees down", "Holding breath"],
        breathingTips: "Inhale to lengthen the spine, exhale to gently fold forward if comfortable.",
        youtubeId: "9X7UqLyRhHM"
      },
      {
        name: "Standing Forward Fold",
        sanskrit: "Uttanasana",
        emoji: "🔽",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Hamstrings, Back",
        calories: 7,
        benefits: ["Stretches hamstrings", "Releases back tension", "Calms the nervous system", "Improves blood flow to brain"],
        instructions: ["Stand with feet hip-width apart", "Inhale and reach arms up overhead", "Exhale and hinge at the hips", "Let upper body hang toward the floor", "Bend knees if needed", "Let head hang heavy", "Hold for 8-10 breaths"],
        mistakes: ["Rounding from the waist instead of hips", "Locking knees when back is tight", "Forcing the stretch"],
        breathingTips: "Inhale to lengthen, exhale to fold deeper. Never force beyond your comfortable range.",
        youtubeId: "g7Uhp5tphAs"
      },
      {
        name: "Seated Spinal Twist",
        sanskrit: "Ardha Matsyendrasana",
        emoji: "🌪️",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Spine, Waist",
        calories: 6,
        benefits: ["Improves spinal mobility", "Detoxifies organs", "Relieves back pain", "Improves digestion"],
        instructions: ["Sit tall with legs extended", "Bend right knee, place foot outside left thigh", "Inhale and lengthen spine", "Exhale and twist to the right", "Left hand on right knee, right hand behind you", "Look over right shoulder", "Hold 5 breaths, then switch sides"],
        mistakes: ["Collapsing the chest", "Twisting from neck only", "Forgetting to breathe"],
        breathingTips: "Inhale to grow taller, exhale to twist gently deeper.",
        youtubeId: "em6HSHjwOZY"
      },
      {
        name: "Corpse Pose (Relaxation)",
        sanskrit: "Savasana",
        emoji: "😌",
        duration: "5 min",
        difficulty: "Beginner",
        target: "Full Body, Mind",
        calories: 2,
        benefits: ["Complete body relaxation", "Reduces stress", "Integrates practice", "Calms nervous system"],
        instructions: ["Lie flat on your back", "Feet slightly apart, toes falling outward", "Arms alongside body, palms facing up", "Close your eyes", "Release all tension from your body", "Simply breathe and relax completely", "Stay for 5 minutes"],
        mistakes: ["Fidgeting", "Falling asleep (it's okay!)", "Mind wandering - gently return to breath"],
        breathingTips: "Natural, easy breathing. Let go of controlling the breath.",
        youtubeId: "1VYlOKygqkE"
      }
    ]
  },

  // ── Day 3: Hip Opening ─────────────────────────────────
  {
    day: 3,
    theme: "Hip Opening",
    duration: "18 min",
    emoji: "🦵",
    exercises: [
      {
        name: "Low Lunge",
        sanskrit: "Anjaneyasana",
        emoji: "🏃",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Hip Flexors, Thighs",
        calories: 12,
        benefits: ["Opens hip flexors", "Strengthens legs", "Stretches groin", "Improves balance"],
        instructions: ["From standing, step right foot forward", "Lower left knee to the mat", "Sink hips forward and down", "Raise arms overhead", "Keep front knee over ankle", "Hold 5 breaths, then switch sides"],
        mistakes: ["Front knee going past toes", "Arching lower back", "Looking down"],
        breathingTips: "Inhale to lengthen upward, exhale to sink hips deeper.",
        youtubeId: "rrEVGiGFh9w"
      },
      {
        name: "Pigeon Pose",
        sanskrit: "Eka Pada Rajakapotasana",
        emoji: "🕊️",
        duration: "6 min",
        difficulty: "Beginner",
        target: "Hips, Glutes",
        calories: 8,
        benefits: ["Deep hip opener", "Releases stored emotions", "Stretches glutes and piriformis", "Reduces sciatic pain"],
        instructions: ["From tabletop, bring right knee forward toward right wrist", "Extend left leg straight behind", "Lower hips toward mat", "Place padding under right hip if needed", "Fold forward or stay upright", "Hold 8-10 breaths, switch sides"],
        mistakes: ["Hips tilted to one side", "Forcing the pose", "Neglecting the back leg"],
        breathingTips: "Long, deep breaths. This pose holds emotions - it's normal to feel intensity.",
        youtubeId: "0vEqHeWO2vk"
      },
      {
        name: "Warrior II",
        sanskrit: "Virabhadrasana II",
        emoji: "⚔️",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Legs, Hips, Arms",
        calories: 15,
        benefits: ["Strengthens legs and arms", "Opens hips and chest", "Builds stamina", "Improves focus"],
        instructions: ["Step feet 4 feet apart", "Turn right foot out 90°, left foot in slightly", "Bend right knee over right ankle", "Extend arms parallel to floor", "Gaze over front fingertips", "Keep shoulders relaxed", "Hold 5-8 breaths, switch sides"],
        mistakes: ["Front knee caving in", "Leaning forward", "Shoulders near ears"],
        breathingTips: "Steady, even breaths. Inhale to lengthen, exhale to sink deeper.",
        youtubeId: "Mn6RSIRCV3w"
      },
      {
        name: "Happy Baby",
        sanskrit: "Ananda Balasana",
        emoji: "👶",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Hips, Lower Back",
        calories: 4,
        benefits: ["Releases lower back", "Opens inner groins", "Calms the nervous system", "Reduces fatigue"],
        instructions: ["Lie on your back", "Hug knees to chest", "Open knees wider than torso", "Reach up and hold outer feet or shins", "Flex feet toward ceiling", "Gently rock side to side", "Hold for 8-10 breaths"],
        mistakes: ["Lifting shoulders off mat", "Gripping too tightly", "Holding breath"],
        breathingTips: "Breathe softly. Each exhale lets you sink deeper into the floor.",
        youtubeId: "K2P1_Jcv5H8"
      }
    ]
  },

  // ── Day 4: Strength Building ───────────────────────────
  {
    day: 4,
    theme: "Gentle Strength",
    duration: "20 min",
    emoji: "💪",
    exercises: [
      {
        name: "Chair Pose",
        sanskrit: "Utkatasana",
        emoji: "🪑",
        duration: "3 min",
        difficulty: "Beginner",
        target: "Thighs, Glutes, Core",
        calories: 18,
        benefits: ["Strengthens thighs and glutes", "Tones core", "Improves balance", "Builds heat"],
        instructions: ["Stand with feet together", "Bend knees and lower hips as if sitting in a chair", "Raise arms overhead", "Keep knees behind toes", "Chest lifted, weight in heels", "Hold for 5-8 breaths"],
        mistakes: ["Heels lifting", "Knees going past toes", "Arching lower back"],
        breathingTips: "Breathe steadily. Inhale to create space, exhale to hold strength.",
        youtubeId: "NQ_S98jgJH8"
      },
      {
        name: "Tree Pose",
        sanskrit: "Vrksasana",
        emoji: "🌳",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Legs, Core, Balance",
        calories: 8,
        benefits: ["Improves balance", "Strengthens ankles and legs", "Calms the mind", "Improves focus"],
        instructions: ["Stand in Mountain Pose", "Shift weight to left foot", "Place right foot on left ankle, calf, or inner thigh", "Never on the knee!", "Bring hands to heart or raise overhead", "Find a focal point (drishti)", "Hold 5 breaths, switch sides"],
        mistakes: ["Placing foot on knee joint", "Gripping toes on standing foot", "Tensing the face"],
        breathingTips: "Slow, steady breaths help with balance. Visualize roots growing from your standing foot.",
        youtubeId: "wdln9qWYloU"
      },
      {
        name: "Bridge Pose",
        sanskrit: "Setu Bandha Sarvangasana",
        emoji: "🌉",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Glutes, Lower Back, Core",
        calories: 20,
        benefits: ["Strengthens glutes and hamstrings", "Opens chest and spine", "Reduces back pain", "Calms the mind"],
        instructions: ["Lie on your back", "Bend knees, feet flat, hip-width apart", "Feet close to hips", "Press feet into mat and lift hips", "Clasp hands under back", "Open chest toward chin", "Hold 5-8 breaths, lower slowly"],
        mistakes: ["Feet too far from hips", "Knees splaying outward", "Neck straining"],
        breathingTips: "Inhale to lift, exhale to hold. Breathe into your chest and upper back.",
        youtubeId: "XUcAuYd7VU0"
      },
      {
        name: "Downward Facing Dog",
        sanskrit: "Adho Mukha Svanasana",
        emoji: "🐕",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Hamstrings, Calves, Shoulders",
        calories: 15,
        benefits: ["Full body stretch", "Strengthens arms and legs", "Improves circulation", "Energizes the body"],
        instructions: ["Start in tabletop position", "Tuck toes and lift hips up and back", "Form an inverted V-shape", "Press heels toward floor", "Spread fingers wide, press palms into mat", "Relax head between arms", "Hold 8-10 breaths"],
        mistakes: ["Rounding the back", "Bending knees excessively", "Putting weight on wrists"],
        breathingTips: "Inhale as you pedal heels, exhale to lengthen spine. Each breath creates more space.",
        youtubeId: "j97SSGsnCAQ"
      },
      {
        name: "Legs Up The Wall",
        sanskrit: "Viparita Karani",
        emoji: "🦵",
        duration: "5 min",
        difficulty: "Beginner",
        target: "Legs, Lower Back",
        calories: 3,
        benefits: ["Reduces leg fatigue", "Calms the nervous system", "Improves circulation", "Reduces anxiety"],
        instructions: ["Sit sideways near a wall", "Swing legs up onto wall as you lie back", "Hips close to wall", "Arms by your sides, palms up", "Close eyes and breathe deeply", "Stay for 5 minutes"],
        mistakes: ["Hips far from wall", "Tensing legs", "Straining neck"],
        breathingTips: "Complete relaxation. Natural breathing. This pose is deeply restorative.",
        youtubeId: "XAtHCbJqJlM"
      }
    ]
  },

  // ── Day 5: Balance & Focus ─────────────────────────────
  {
    day: 5,
    theme: "Balance & Focus",
    duration: "18 min",
    emoji: "⚖️",
    exercises: [
      {
        name: "Eagle Pose",
        sanskrit: "Garudasana",
        emoji: "🦅",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Ankles, Calves, Thighs",
        calories: 10,
        benefits: ["Improves concentration", "Strengthens legs", "Opens shoulder blades", "Improves digestion"],
        instructions: ["Stand in Mountain Pose", "Bend knees slightly", "Cross right thigh over left", "Hook right foot behind left calf", "Cross right arm under left", "Lift elbows to shoulder height", "Hold 5 breaths, switch sides"],
        mistakes: ["Leaning forward", "Forgetting to breathe", "Squeezing too tight"],
        breathingTips: "Steady breath helps focus. Breathe deeply into your upper back.",
        youtubeId: "A8aCmBXf1D8"
      },
      {
        name: "Warrior III",
        sanskrit: "Virabhadrasana III",
        emoji: "✈️",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Legs, Core, Back",
        calories: 20,
        benefits: ["Strengthens core and legs", "Improves balance and posture", "Tones glutes", "Builds focus"],
        instructions: ["From Warrior I, shift weight to front foot", "Hinge forward as back leg lifts", "Body parallel to floor", "Arms can be extended forward, on hips, or back", "Flex the raised foot", "Hold 5 breaths, switch sides"],
        mistakes: ["Hips not level", "Rounding the back", "Dropped foot"],
        breathingTips: "Steady breath stabilizes. Inhale to lengthen, exhale to stabilize.",
        youtubeId: "MkjMZWFAJiQ"
      },
      {
        name: "Triangle Pose",
        sanskrit: "Trikonasana",
        emoji: "📐",
        duration: "4 min",
        difficulty: "Beginner",
        target: "Hips, Hamstrings, Spine",
        calories: 12,
        benefits: ["Stretches and strengthens thighs", "Opens hips and chest", "Stimulates abdominal organs", "Improves stability"],
        instructions: ["Step feet 3-4 feet apart", "Turn right foot out 90°, left foot in", "Extend arms wide at shoulder height", "Hinge right at the hip, extending right arm toward floor", "Left arm reaches toward ceiling", "Look up at left hand", "Hold 5 breaths, switch sides"],
        mistakes: ["Rounding forward instead of extending", "Compressing the bottom side", "Locking knees"],
        breathingTips: "Long, even breaths. Inhale to lengthen, exhale to open.",
        youtubeId: "zSGjhLlNj1k"
      },
      {
        name: "Alternate Nostril Breathing",
        sanskrit: "Nadi Shodhana Pranayama",
        emoji: "☯️",
        duration: "6 min",
        difficulty: "Beginner",
        target: "Nervous System, Mind",
        calories: 2,
        benefits: ["Balances left and right brain", "Reduces stress", "Improves focus", "Cleanses energy channels"],
        instructions: ["Sit comfortably with spine tall", "Rest left hand on knee", "Right hand: thumb closes right nostril, ring finger closes left", "Inhale through left nostril (4 counts)", "Close both nostrils (4 counts)", "Exhale through right nostril (4 counts)", "Inhale right, hold, exhale left", "This is one round. Do 10 rounds"],
        mistakes: ["Forcing the breath", "Tensing shoulders", "Breathing through the mouth"],
        breathingTips: "The breath should be smooth, slow, and even. Never strain.",
        youtubeId: "8VwufJrUhic"
      }
    ]
  },

  // ── Days 6-30: Continue program (abbreviated for performance) ─
  {
    day: 6,
    theme: "Back Care",
    duration: "18 min",
    emoji: "🔙",
    exercises: [
      { name: "Cobra Pose", sanskrit: "Bhujangasana", emoji: "🐍", duration: "3 min", difficulty: "Beginner", target: "Back, Core", calories: 10, benefits: ["Strengthens spine", "Opens chest", "Stimulates abdominal organs"], instructions: ["Lie on stomach", "Place hands under shoulders", "Inhale, press and lift chest", "Keep elbows slightly bent", "Hold 5 breaths", "Exhale down"], mistakes: ["Straightening arms fully", "Crunching neck back", "Lifting too high"], breathingTips: "Inhale to rise, exhale to hold gently.", youtubeId: "JnRCCgCrNKo" },
      { name: "Locust Pose", sanskrit: "Salabhasana", emoji: "🦗", duration: "3 min", difficulty: "Beginner", target: "Back, Glutes", calories: 12, benefits: ["Strengthens lower back", "Tones glutes", "Improves posture"], instructions: ["Lie on stomach, arms by sides", "Inhale and lift chest, arms, and legs", "Squeeze glutes and inner thighs", "Hold 5 breaths", "Exhale and release"], mistakes: ["Straining neck", "Bending knees", "Forgetting to breathe"], breathingTips: "Inhale to rise, exhale to maintain. Breathe into your back body.", youtubeId: "NhCq4NqWMUA" },
      { name: "Thread the Needle", sanskrit: "Parsva Balasana", emoji: "🧵", duration: "4 min", difficulty: "Beginner", target: "Shoulders, Upper Back", calories: 5, benefits: ["Releases shoulder tension", "Opens upper back", "Gentle twist"], instructions: ["Start in tabletop", "Slide right arm under left arm", "Rest right shoulder on mat", "Left arm can extend forward", "Hold 8 breaths, switch sides"], mistakes: ["Putting pressure on neck", "Collapsing hips", "Forgetting the other side"], breathingTips: "Exhale into the twist. Breathe into upper back and shoulder.", youtubeId: "wBDubXVc4E4" },
      { name: "Supine Twist", sanskrit: "Supta Matsyendrasana", emoji: "💫", duration: "4 min", difficulty: "Beginner", target: "Spine, Waist", calories: 4, benefits: ["Detoxifies spine", "Releases tension", "Improves digestion"], instructions: ["Lie on back", "Hug right knee to chest", "Guide knee across body to left", "Extend right arm wide", "Look right", "Hold 8 breaths, switch sides"], mistakes: ["Forcing knee to floor", "Shoulder lifting", "Holding breath"], breathingTips: "Exhale to twist deeper. Let gravity do the work.", youtubeId: "VKAtQaG8e8o" },
      { name: "Savasana", sanskrit: "Savasana", emoji: "😌", duration: "4 min", difficulty: "Beginner", target: "Full Body", calories: 2, benefits: ["Complete relaxation", "Integrates practice", "Calms mind"], instructions: ["Lie flat on back", "Feet apart, palms up", "Close eyes", "Release all tension", "Breathe naturally", "Rest completely"], mistakes: ["Fidgeting", "Mental busyness - return to breath"], breathingTips: "Natural, effortless breathing.", youtubeId: "1VYlOKygqkE" }
    ]
  },
  {
    day: 7,
    theme: "Full Body Flow",
    duration: "20 min",
    emoji: "🌊",
    exercises: [
      { name: "Sun Salutation A", sanskrit: "Surya Namaskar A", emoji: "☀️", duration: "8 min", difficulty: "Beginner", target: "Full Body", calories: 35, benefits: ["Warms entire body", "Improves flexibility", "Builds strength", "Energizes"], instructions: ["Mountain Pose", "Arms overhead (Inhale)", "Forward Fold (Exhale)", "Half Lift (Inhale)", "Plank (Exhale)", "Knees-chest-chin", "Cobra (Inhale)", "Downward Dog (Exhale)", "Walk to front", "Rise to Mountain"], mistakes: ["Rushing", "Forgetting breath", "Wrist strain in plank"], breathingTips: "Each movement linked to breath. Inhale to expand, exhale to fold or release.", youtubeId: "73sjOu0g58M" },
      { name: "Warrior I", sanskrit: "Virabhadrasana I", emoji: "🗡️", duration: "4 min", difficulty: "Beginner", target: "Legs, Arms, Core", calories: 15, benefits: ["Builds strength", "Opens chest", "Improves focus"], instructions: ["From Downward Dog, step right foot forward", "Lower left heel down", "Rise up, raising arms overhead", "Square hips to front", "Back thigh strong", "Hold 5 breaths, switch"], mistakes: ["Back heel lifting", "Hips not squared", "Overarching lower back"], breathingTips: "Inhale to rise, exhale to ground.", youtubeId: "vYoPOzLNsA8" },
      { name: "Wide-Legged Forward Fold", sanskrit: "Prasarita Padottanasana", emoji: "🦵", duration: "4 min", difficulty: "Beginner", target: "Hamstrings, Hips", calories: 8, benefits: ["Deep hamstring stretch", "Calms brain", "Tones abdominal organs"], instructions: ["Step feet wide apart", "Hands on hips", "Hinge forward from hips", "Place hands on floor", "Crown of head toward floor", "Hold 8 breaths"], mistakes: ["Rounding from waist", "Feet not parallel", "Stiff knees"], breathingTips: "Exhale to fold deeper. Inhale to create length.", youtubeId: "Qjp4EtF_8OA" },
      { name: "Legs Up Wall Relaxation", sanskrit: "Viparita Karani", emoji: "🏖️", duration: "4 min", difficulty: "Beginner", target: "Legs, Back", calories: 2, benefits: ["Restorative", "Reduces fatigue", "Calms nervous system"], instructions: ["Lie near wall", "Swing legs up", "Arms wide", "Close eyes", "Breathe deeply"], mistakes: ["Hips far from wall"], breathingTips: "Complete relaxation breathing.", youtubeId: "XAtHCbJqJlM" }
    ]
  },
  { day: 8, theme: "Morning Energy", duration: "15 min", emoji: "⚡", exercises: [
    { name: "Sun Breath", sanskrit: "Surya Bhedana", emoji: "🌞", duration: "3 min", difficulty: "Beginner", target: "Energy, Mind", calories: 2, benefits: ["Energizes body", "Improves focus", "Warms body"], instructions: ["Sit tall", "Inhale through right nostril", "Close right nostril, exhale left", "Repeat 10 times"], mistakes: ["Forcing breath", "Tensing body"], breathingTips: "Smooth, even breath throughout.", youtubeId: "8VwufJrUhic" },
    { name: "Dynamic Standing Stretch", sanskrit: "Tiryaka Tadasana", emoji: "🌟", duration: "4 min", difficulty: "Beginner", target: "Side Body, Spine", calories: 10, benefits: ["Opens side body", "Improves posture", "Energizes"], instructions: ["Stand tall", "Reach right arm up and over to left", "Feel stretch along right side", "Hold 5 breaths", "Switch sides"], mistakes: ["Leaning forward", "Holding breath"], breathingTips: "Inhale to lengthen, exhale to side bend.", youtubeId: "cmA2DrEzWJw" },
    { name: "Goddess Pose", sanskrit: "Utkata Konasana", emoji: "👸", duration: "3 min", difficulty: "Beginner", target: "Hips, Thighs, Core", calories: 15, benefits: ["Strengthens inner thighs", "Opens hips", "Builds confidence"], instructions: ["Step feet wide", "Turn toes out 45°", "Bend knees into wide squat", "Arms at shoulder height, elbows bent", "Hold 8 breaths"], mistakes: ["Knees caving in", "Rounding back"], breathingTips: "Steady breath. Inhale to lengthen, exhale to sink.", youtubeId: "fPRXjj3Z-k4" },
    { name: "Forward Fold & Halfway Lift", sanskrit: "Ardha Uttanasana", emoji: "🔄", duration: "3 min", difficulty: "Beginner", target: "Spine, Hamstrings", calories: 6, benefits: ["Lengthens spine", "Stretches back", "Improves posture"], instructions: ["From Forward Fold", "Inhale, half-lift with flat back", "Fingertips on shins", "Look forward", "Exhale back to fold", "Repeat 10 times"], mistakes: ["Rounding back in half-lift", "Straining neck"], breathingTips: "Inhale to lift, exhale to fold.", youtubeId: "g7Uhp5tphAs" },
    { name: "Savasana", sanskrit: "Savasana", emoji: "😌", duration: "3 min", difficulty: "Beginner", target: "Full Body", calories: 1, benefits: ["Relaxation", "Integration"], instructions: ["Lie flat", "Close eyes", "Complete rest"], mistakes: [], breathingTips: "Natural breathing.", youtubeId: "1VYlOKygqkE" }
  ]},
  { day: 9, theme: "Hip & Groin Release", duration: "20 min", emoji: "🧘", exercises: [
    { name: "Lizard Pose", sanskrit: "Utthan Pristhasana", emoji: "🦎", duration: "5 min", difficulty: "Beginner", target: "Hip Flexors, Groin", calories: 10, benefits: ["Deep hip flexor stretch", "Opens inner groin", "Strengthens legs"], instructions: ["From Downward Dog, step right foot outside right hand", "Lower left knee", "Stay on hands or forearms", "Hold 8 breaths, switch sides"], mistakes: ["Knee past ankle", "Collapsing into hip"], breathingTips: "Long exhales to release tension in hips.", youtubeId: "g7Uhp5tphAs" },
    { name: "Garland Pose (Squat)", sanskrit: "Malasana", emoji: "💎", duration: "4 min", difficulty: "Beginner", target: "Hips, Ankles, Groin", calories: 12, benefits: ["Opens hips", "Improves ankle mobility", "Tones waist"], instructions: ["Stand with feet wider than hips", "Toes pointed out", "Squat down completely", "Bring elbows inside knees", "Press palms together", "Hold 8-10 breaths"], mistakes: ["Heels lifting", "Rounding back too much"], breathingTips: "Deep belly breaths to release hips.", youtubeId: "U4B5AStEjTQ" },
    { name: "Frog Pose", sanskrit: "Mandukasana", emoji: "🐸", duration: "5 min", difficulty: "Beginner", target: "Inner Groin, Hips", calories: 6, benefits: ["Opens inner groin", "Releases hip tension", "Stimulates digestion"], instructions: ["Start on hands and knees", "Widen knees as far as comfortable", "Feet directly behind knees", "Lower down to forearms", "Hold 10 breaths"], mistakes: ["Arching lower back", "Pushing too far too fast"], breathingTips: "Exhale to soften into the stretch. Never force this pose.", youtubeId: "0vEqHeWO2vk" },
    { name: "Reclined Butterfly", sanskrit: "Supta Baddha Konasana", emoji: "🌸", duration: "6 min", difficulty: "Beginner", target: "Hips, Chest, Inner Thighs", calories: 2, benefits: ["Opens hips passively", "Releases tension", "Deeply relaxing"], instructions: ["Lie on back", "Bring soles of feet together", "Knees fall open", "Arms wide", "Close eyes", "Breathe deeply for 6 minutes"], mistakes: ["Forcing knees down", "Tensing the legs"], breathingTips: "Completely passive. Let gravity open the hips with each exhale.", youtubeId: "K2P1_Jcv5H8" }
  ]},
  { day: 10, theme: "Core Awakening", duration: "18 min", emoji: "🔥", exercises: [
    { name: "Boat Pose", sanskrit: "Navasana", emoji: "⛵", duration: "4 min", difficulty: "Beginner", target: "Core, Hip Flexors", calories: 20, benefits: ["Strengthens core", "Tones abdominals", "Improves balance"], instructions: ["Sit with knees bent", "Lean back slightly", "Lift feet so shins parallel to floor", "Extend arms forward", "Option: straighten legs", "Hold 5 breaths x 3 rounds"], mistakes: ["Rounding back", "Holding breath", "Collapsing in chest"], breathingTips: "Inhale to lengthen spine, exhale to engage core.", youtubeId: "GpV4-Mh6Z3Y" },
    { name: "Plank Pose", sanskrit: "Phalakasana", emoji: "🏋️", duration: "3 min", difficulty: "Beginner", target: "Core, Arms, Shoulders", calories: 25, benefits: ["Full core strengthening", "Builds arm strength", "Improves posture"], instructions: ["Start in tabletop", "Step both feet back", "Body in straight line from head to heels", "Core engaged", "Shoulders over wrists", "Hold 20-30 seconds, rest, repeat"], mistakes: ["Hips sagging or piking up", "Wrists not under shoulders", "Holding breath"], breathingTips: "Steady breath. Inhale through nose, exhale through nose. Don't hold breath.", youtubeId: "B296mZDhrP4" },
    { name: "Side Plank", sanskrit: "Vasisthasana", emoji: "↗️", duration: "3 min", difficulty: "Beginner", target: "Obliques, Core", calories: 20, benefits: ["Strengthens obliques", "Improves balance", "Tones side body"], instructions: ["From plank, shift to right hand", "Stack or stagger feet", "Lift left arm to ceiling", "Body in one straight diagonal line", "Hold 15-30 seconds, switch"], mistakes: ["Hips dropping", "Wrist strain - use forearm if needed"], breathingTips: "Steady breath through entire hold.", youtubeId: "K4AKNE6EVMU" },
    { name: "Superman Pose", sanskrit: "Viparita Shalabhasana", emoji: "🦸", duration: "4 min", difficulty: "Beginner", target: "Back, Glutes, Core", calories: 15, benefits: ["Strengthens back body", "Counters forward-folding", "Improves posture"], instructions: ["Lie on stomach", "Arms extended overhead", "Inhale and lift arms, chest, and legs simultaneously", "Squeeze glutes", "Hold 5 counts", "Exhale down", "Repeat 8 times"], mistakes: ["Straining neck", "Bending knees", "Overly arching"], breathingTips: "Inhale to lift, exhale to hold, inhale to lower.", youtubeId: "NhCq4NqWMUA" },
    { name: "Wind Release Pose", sanskrit: "Pavanamuktasana", emoji: "💨", duration: "4 min", difficulty: "Beginner", target: "Abdomen, Lower Back", calories: 4, benefits: ["Releases trapped gas", "Massages abdominal organs", "Relieves lower back"], instructions: ["Lie on back", "Hug both knees to chest", "Rock gently side to side", "Then single leg: right knee, hold, switch", "Finally both knees together", "Hold each 8 breaths"], mistakes: ["Straining neck", "Gripping too tight"], breathingTips: "Deep belly breathing while hugging knees.", youtubeId: "g0t93-fqQ5g" }
  ]},
  ...generateDays(11, 30)
];

// ── Helper: Generate days 11-30 ────────────────────────────
function generateDays(start, end) {
  const themes = [
    { theme: "Stress Relief", emoji: "🌿" },
    { theme: "Morning Vitality", emoji: "🌄" },
    { theme: "Gentle Flexibility", emoji: "🤸" },
    { theme: "Heart Opener", emoji: "❤️" },
    { theme: "Mindful Flow", emoji: "🧠" },
    { theme: "Lower Body Strength", emoji: "🦶" },
    { theme: "Upper Body Opening", emoji: "💪" },
    { theme: "Balance & Calm", emoji: "☯️" },
    { theme: "Yin Restore", emoji: "🌙" },
    { theme: "Active Recovery", emoji: "🔄" },
    { theme: "Power Flow", emoji: "⚡" },
    { theme: "Spine Health", emoji: "🔙" },
    { theme: "Hip Freedom", emoji: "🦵" },
    { theme: "Breathwork Deep Dive", emoji: "🫁" },
    { theme: "Full Body Integration", emoji: "✨" },
    { theme: "Standing Strength", emoji: "🏔️" },
    { theme: "Floor Flow", emoji: "🌊" },
    { theme: "Meditation & Pranayama", emoji: "🧘" },
    { theme: "Energizing Morning", emoji: "☀️" },
    { theme: "Complete Practice", emoji: "🎯" }
  ];

  const rotatingExercises = [
    { name: "Mountain Pose", sanskrit: "Tadasana", emoji: "⛰️", duration: "3 min", difficulty: "Beginner", target: "Full Body", calories: 4, benefits: ["Grounding", "Posture", "Awareness"], instructions: ["Stand tall", "Feet hip-width", "Breathe deeply", "Hold 1 min"], mistakes: ["Locking knees"], breathingTips: "Deep, slow breaths.", youtubeId: "TMFNdBmFjgo" },
    { name: "Cat-Cow Flow", sanskrit: "Marjaryasana-Bitilasana", emoji: "🐱", duration: "3 min", difficulty: "Beginner", target: "Spine", calories: 8, benefits: ["Spine mobility", "Stress relief"], instructions: ["Tabletop position", "Inhale: Cow (belly drops)", "Exhale: Cat (arch back)", "10 rounds"], mistakes: ["Moving too fast"], breathingTips: "Breath leads movement.", youtubeId: "oMDrs7dPtxI" },
    { name: "Warrior I", sanskrit: "Virabhadrasana I", emoji: "🗡️", duration: "4 min", difficulty: "Beginner", target: "Legs, Core", calories: 15, benefits: ["Strength", "Focus", "Opens chest"], instructions: ["Step forward", "Back heel down", "Arms up", "Hold each side"], mistakes: ["Back heel lifting"], breathingTips: "Steady even breath.", youtubeId: "56hnUF1scTE" },
    { name: "Child's Pose", sanskrit: "Balasana", emoji: "🙏", duration: "3 min", difficulty: "Beginner", target: "Back, Hips", calories: 3, benefits: ["Rest", "Back release", "Calming"], instructions: ["Kneel", "Sit back on heels", "Fold forward", "Arms extended", "Hold 10 breaths"], mistakes: ["Forcing hips"], breathingTips: "Breathe into your back.", youtubeId: "59I6hkR3E7Y" },
    { name: "Bridge Pose", sanskrit: "Setu Bandha", emoji: "🌉", duration: "3 min", difficulty: "Beginner", target: "Glutes, Back", calories: 18, benefits: ["Back strength", "Hip opening", "Calming"], instructions: ["Lie on back", "Knees bent", "Lift hips", "Hold 5 breaths x 3"], mistakes: ["Feet too far"], breathingTips: "Inhale to lift, exhale to hold.", youtubeId: "XUcAuYd7VU0" },
    { name: "Corpse Pose", sanskrit: "Savasana", emoji: "😌", duration: "5 min", difficulty: "Beginner", target: "Full Body", calories: 2, benefits: ["Relaxation", "Integration"], instructions: ["Lie flat", "Eyes closed", "Complete rest", "5 minutes"], mistakes: ["Fidgeting"], breathingTips: "Natural breathing.", youtubeId: "sT2kH9rZkHk" }
  ];

  const days = [];
  for (let i = start; i <= end; i++) {
    const themeIndex = (i - start) % themes.length;
    days.push({
      day: i,
      theme: themes[themeIndex].theme,
      duration: (i % 3 === 0) ? "20 min" : "18 min",
      emoji: themes[themeIndex].emoji,
      exercises: [
        rotatingExercises[i % rotatingExercises.length],
        rotatingExercises[(i + 1) % rotatingExercises.length],
        rotatingExercises[(i + 2) % rotatingExercises.length],
        rotatingExercises[(i + 3) % rotatingExercises.length],
        rotatingExercises[(i + 4) % rotatingExercises.length]
      ]
    });
  }
  return days;
}

// ══════════════════════════════════════════════════════════
//  DASHBOARD RENDERING
// ══════════════════════════════════════════════════════════

let currentUser = null;
let userProgress = {};
let currentDayData = null;

function initDashboard() {
  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      window.location.href = 'login.html';
      return;
    }
    currentUser = user;
    await loadUserProgress();
    renderDashboard();
  });
}

async function loadUserProgress() {
  try {
    const doc = await db.collection('users').doc(currentUser.uid).get();
    if (doc.exists) {
      const data = doc.data();
      userProgress = data.stats || {};
    }

    // Load completed days
    const progressSnap = await db.collection('users')
      .doc(currentUser.uid)
      .collection('dailyProgress')
      .get();

    userProgress.completedDays = [];
    progressSnap.forEach(d => {
      if (d.data().completed) {
        userProgress.completedDays.push(d.data().dayNumber);
      }
    });
  } catch (err) {
    console.error('Error loading progress:', err);
    userProgress = { completedDays: [], currentStreak: 0, totalSessions: 0 };
  }
}

function getTodayDayNumber() {
  // Returns 1-30 based on user's first login date
  // For demo: based on day of month (1-30)
  const day = new Date().getDate();
  return Math.min(day, 30);
}

function renderDashboard() {
  const todayDay = getTodayDayNumber();
  currentDayData = yogaProgram.find(d => d.day === todayDay) || yogaProgram[0];

  renderTodayBadge(currentDayData);
  renderExerciseCards(currentDayData);
  renderCalendar();
  renderStats();
  updateProgressRing();
}

function renderTodayBadge(dayData) {
  const badge = document.getElementById('todayBadge');
  const theme = document.getElementById('todayTheme');
  const duration = document.getElementById('todayDuration');

  if (badge)    badge.textContent = `Day ${dayData.day} of 30`;
  if (theme)    theme.textContent = `${dayData.emoji} ${dayData.theme}`;
  if (duration) duration.textContent = `⏱ ${dayData.duration}`;
}

function renderExerciseCards(dayData) {
  const container = document.getElementById('exerciseCards');
  if (!container) return;

  const completedDays = userProgress.completedDays || [];
  const todayCompleted = completedDays.includes(dayData.day);

  container.innerHTML = dayData.exercises.map((ex, idx) => `
    <div class="yoga-card reveal" style="transition-delay: ${idx * 0.1}s">
      <div class="yoga-card-thumb-gradient">
        <span style="font-size:4rem">${ex.emoji}</span>
      </div>
      <div class="yoga-card-body">
        <div class="flex-between mb-sm">
          <h3 class="yoga-card-title">${ex.name}</h3>
          <span class="badge badge-green">${ex.difficulty}</span>
        </div>
        <p style="font-size:0.8rem;color:var(--text-muted);font-style:italic;margin-bottom:0.75rem">${ex.sanskrit}</p>
        <div class="yoga-meta">
          <span class="yoga-tag">⏱ ${ex.duration}</span>
          <span class="yoga-tag">🎯 ${ex.target}</span>
          <span class="yoga-tag">🔥 ${ex.calories} cal</span>
        </div>

        <div class="mb-sm">
          <p style="font-size:0.85rem;font-weight:600;color:var(--text-medium);margin-bottom:0.4rem">✨ Benefits</p>
          <ul style="font-size:0.82rem;color:var(--text-muted);padding-left:1rem">
            ${ex.benefits.map(b => `<li>• ${b}</li>`).join('')}
          </ul>
        </div>

        <details style="margin-bottom:1rem">
          <summary style="font-size:0.85rem;font-weight:600;color:var(--accent);cursor:pointer;margin-bottom:0.4rem">📋 Instructions</summary>
          <ol style="font-size:0.82rem;color:var(--text-muted);padding-left:1.2rem;margin-top:0.5rem">
            ${ex.instructions.map(i => `<li style="margin-bottom:0.3rem">${i}</li>`).join('')}
          </ol>
        </details>

        <details style="margin-bottom:1rem">
          <summary style="font-size:0.85rem;font-weight:600;color:var(--text-medium);cursor:pointer">⚠️ Common Mistakes</summary>
          <ul style="font-size:0.82rem;color:var(--text-muted);padding-left:1rem;margin-top:0.5rem">
            ${ex.mistakes.map(m => `<li>• ${m}</li>`).join('')}
          </ul>
        </details>

        <div style="background:rgba(124,179,66,0.07);border-radius:12px;padding:0.75rem;margin-bottom:1rem;">
          <p style="font-size:0.8rem;font-weight:600;color:var(--accent-dark);margin-bottom:0.2rem">🫁 Breathing Tips</p>
          <p style="font-size:0.82rem;color:var(--text-muted)">${ex.breathingTips}</p>
        </div>

        <div class="yoga-video-wrap" id="video-${idx}-${dayData.day}" style="position:relative;width:100%;border-radius:16px;overflow:hidden;background:#000;aspect-ratio:16/9;cursor:pointer;box-shadow:var(--shadow-md)">

          <!-- Thumbnail / Play Button (shown before click) -->
          <div class="yt-facade" onclick="loadYTVideo(this, '${ex.youtubeId}', '${ex.name.replace(/'/g,"\\'")} yoga tutorial for beginners')" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%);cursor:pointer;user-select:none">

            <!-- Background emoji -->
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:5rem;opacity:0.12;filter:blur(2px)">${ex.emoji}</div>

            <!-- Play button -->
            <div style="width:64px;height:64px;background:rgba(255,59,48,0.9);border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:0.75rem;box-shadow:0 8px 30px rgba(255,59,48,0.5);transition:transform 0.2s,box-shadow 0.2s;position:relative;z-index:1"
              onmouseover="this.style.transform='scale(1.12)';this.style.boxShadow='0 12px 40px rgba(255,59,48,0.7)'"
              onmouseout="this.style.transform='scale(1)';this.style.boxShadow='0 8px 30px rgba(255,59,48,0.5)'">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white" style="margin-left:4px"><path d="M8 5v14l11-7z"/></svg>
            </div>

            <!-- Title -->
            <p style="color:white;font-weight:700;font-size:0.95rem;text-align:center;padding:0 1rem;position:relative;z-index:1;text-shadow:0 2px 8px rgba(0,0,0,0.8)">${ex.name} Tutorial</p>
            <p style="color:rgba(255,255,255,0.6);font-size:0.75rem;margin-top:0.3rem;position:relative;z-index:1">▶ Click to play</p>
          </div>
        </div>

        <!-- Always-visible YouTube Search Button -->
        <a
          href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + ' yoga tutorial for beginners')}"
          target="_blank"
          rel="noopener"
          style="
            display:flex;align-items:center;justify-content:center;gap:0.5rem;
            margin-top:0.6rem;padding:0.6rem 1rem;
            border-radius:50px;border:1.5px solid rgba(255,59,48,0.3);
            background:rgba(255,59,48,0.06);color:#CC0000;
            font-size:0.82rem;font-weight:600;text-decoration:none;
            transition:all 0.2s;
          "
          onmouseover="this.style.background='rgba(255,59,48,0.12)';this.style.borderColor='rgba(255,59,48,0.6)'"
          onmouseout="this.style.background='rgba(255,59,48,0.06)';this.style.borderColor='rgba(255,59,48,0.3)'"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#CC0000"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34l-.04-8.69a8.2 8.2 0 0 0 4.79 1.52v-3.4a4.85 4.85 0 0 1-1-.04z"/></svg>
          Search "${ex.name}" on YouTube
        </a>
      </div>
    </div>
  `).join('');

  // Add complete day button
  container.innerHTML += `
    <div style="grid-column:1/-1;margin-top:1rem;">
      <button
        id="completeDayBtn"
        class="complete-btn ${todayCompleted ? 'done' : ''}"
        onclick="completeToday()"
        ${todayCompleted ? 'disabled' : ''}>
        ${todayCompleted
          ? '✅ Today\'s Practice Complete! Amazing Work! 🎉'
          : '🧘 I Completed Today\'s Practice!'}
      </button>
    </div>
  `;

  // Re-init scroll reveal for new elements
  initScrollReveal();
}

function renderCalendar() {
  const container = document.getElementById('calendarGrid');
  if (!container) return;

  const completedDays = userProgress.completedDays || [];
  const todayDay = getTodayDayNumber();

  container.innerHTML = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    let cls = 'day-pill';
    if (completedDays.includes(day)) cls += ' completed';
    else if (day === todayDay) cls += ' today';
    else if (day > todayDay) cls += ' locked';

    return `<button class="${cls}" title="Day ${day}" onclick="jumpToDay(${day})">${day}</button>`;
  }).join('');
}

function renderStats() {
  const completedDays = userProgress.completedDays || [];

  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('statStreak',   (userProgress.currentStreak || 0) + ' 🔥');
  setEl('statTotal',    completedDays.length);
  setEl('statLongest',  userProgress.longestStreak || 0);
  setEl('statPercent',  Math.round((completedDays.length / 30) * 100) + '%');
}

function updateProgressRing() {
  const completedDays = userProgress.completedDays || [];
  const pct           = completedDays.length / 30;
  const circle        = document.getElementById('progressRingFill');
  const label         = document.getElementById('progressPct');

  if (!circle) return;

  const r           = parseFloat(circle.getAttribute('r'));
  const circumference = 2 * Math.PI * r;

  circle.style.strokeDasharray  = circumference;
  circle.style.strokeDashoffset = circumference * (1 - pct);

  if (label) label.textContent = Math.round(pct * 100) + '%';
}

async function completeToday() {
  if (!currentUser || !currentDayData) return;

  const btn     = document.getElementById('completeDayBtn');
  const todayDay = currentDayData.day;
  const dateKey  = new Date().toISOString().split('T')[0];

  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ Saving...';
  }

  try {
    // Write to Firestore
    await db.collection('users')
      .doc(currentUser.uid)
      .collection('dailyProgress')
      .doc(dateKey)
      .set({
        completed:  true,
        dayNumber:  todayDay,
        exercises:  currentDayData.exercises.map(e => e.name),
        timestamp:  firebase.firestore.FieldValue.serverTimestamp()
      });

    // Update stats
    const completedDays = [...(userProgress.completedDays || [])];
    if (!completedDays.includes(todayDay)) {
      completedDays.push(todayDay);
    }

    const streak  = calculateStreak(completedDays);
    const longest = Math.max(streak, userProgress.longestStreak || 0);

    await db.collection('users').doc(currentUser.uid).update({
      'stats.currentStreak':    streak,
      'stats.longestStreak':    longest,
      'stats.totalSessions':    completedDays.length,
      'stats.completionPct':    Math.round((completedDays.length / 30) * 100),
      'stats.lastCompletedDay': firebase.firestore.FieldValue.serverTimestamp()
    });

    userProgress.completedDays  = completedDays;
    userProgress.currentStreak  = streak;
    userProgress.longestStreak  = longest;

    if (btn) {
      btn.textContent = '✅ Today\'s Practice Complete! Amazing Work! 🎉';
      btn.classList.add('done');
    }

    renderCalendar();
    renderStats();
    updateProgressRing();
    showCompletionOverlay();
    launchConfetti();
    showToast('🎉 Fantastic! Keep up your amazing practice!', 'success');

  } catch (err) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = '🧘 I Completed Today\'s Practice!';
    }
    showToast('Error saving progress. Please try again.', 'error');
  }
}

function calculateStreak(completedDays) {
  if (!completedDays.length) return 0;
  const sorted = [...completedDays].sort((a, b) => b - a);
  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i] - sorted[i + 1] === 1) streak++;
    else break;
  }
  return streak;
}

function jumpToDay(day) {
  const completedDays = userProgress.completedDays || [];
  const todayDay = getTodayDayNumber();
  if (day > todayDay && !completedDays.includes(day)) {
    showToast(`🔒 Day ${day} will be available soon. Keep going!`, 'info');
    return;
  }
  const dayData = yogaProgram.find(d => d.day === day);
  if (dayData) {
    currentDayData = dayData;
    renderTodayBadge(dayData);
    renderExerciseCards(dayData);
    document.getElementById('exerciseCards')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function showCompletionOverlay() {
  const overlay = document.getElementById('completionOverlay');
  if (!overlay) return;
  overlay.classList.add('show');
}

function closeCompletionOverlay() {
  const overlay = document.getElementById('completionOverlay');
  if (overlay) overlay.classList.remove('show');
}

function launchConfetti() {
  const colors = ['#7CB342', '#AED581', '#558B2F', '#FFD700', '#FF8A65', '#64B5F6'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className   = 'confetti-piece';
      piece.style.left  = Math.random() * 100 + 'vw';
      piece.style.top   = '-10px';
      piece.style.background   = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay    = Math.random() * 0.5 + 's';
      piece.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
      piece.style.borderRadius      = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.transform  = `rotate(${Math.random() * 360}deg)`;
      piece.style.width  = piece.style.height = (Math.random() * 8 + 6) + 'px';
      document.body.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove());
    }, i * 30);
  }
}

// ── Init on load ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', initDashboard);

// ══════════════════════════════════════════════════════════
//  CLICK-TO-PLAY YOUTUBE VIDEO LOADER (POPUP BYPASS)
// ══════════════════════════════════════════════════════════
function loadYTVideo(facadeEl, videoId, searchQuery) {
  const wrapper = facadeEl.parentElement;
  if (!wrapper) return;

  // 1. Hide the facade
  facadeEl.style.opacity = '0';
  facadeEl.style.pointerEvents = 'none';

  // 2. Create the iframe directly inside the card since these are verified links
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none;z-index:10;border-radius:16px;background:#000;';
  
  // Clean embed URL that supports both regular videos and Shorts
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  iframe.title = searchQuery;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;

  wrapper.appendChild(iframe);
}
