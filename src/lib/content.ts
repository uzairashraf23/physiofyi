import type { BodyArea, Exercise, InjuryGuide } from '@/lib/types';

/**
 * Built-in exercise library and education content. In a future release this
 * moves to a backend so physiotherapists can prescribe custom programs.
 */

export const EXERCISES: Exercise[] = [
  // Knee
  { id: 'knee-quad-sets', name: 'Quad Sets', area: 'knee', emoji: '🦵', level: 'gentle', sets: 3, holdSeconds: 5, how: 'Sit with your leg straight. Tighten the muscle on top of your thigh, pressing the back of your knee down. Hold, then relax.' },
  { id: 'knee-slr', name: 'Straight Leg Raise', area: 'knee', emoji: '🦵', level: 'gentle', sets: 3, reps: 10, how: 'Lie on your back, one knee bent. Keep the other leg straight and lift it to the height of the bent knee, then lower slowly.' },
  { id: 'knee-heel-slides', name: 'Heel Slides', area: 'knee', emoji: '🦵', level: 'gentle', sets: 3, reps: 10, how: 'Lie on your back. Slide your heel toward your buttock, bending the knee as far as comfortable, then slide back out.' },
  { id: 'knee-mini-squat', name: 'Mini Squats', area: 'knee', emoji: '🏋️', level: 'moderate', sets: 3, reps: 12, how: 'Stand holding a counter for balance. Bend your knees to about 30–45°, keeping knees over toes, then return to standing.' },
  { id: 'knee-step-ups', name: 'Step-Ups', area: 'knee', emoji: '🪜', level: 'moderate', sets: 3, reps: 10, how: 'Step up onto a low step leading with the affected leg, then step down slowly with control.' },
  { id: 'knee-bridge', name: 'Glute Bridge', area: 'knee', emoji: '🌉', level: 'moderate', sets: 3, reps: 12, how: 'Lie on your back with knees bent. Squeeze your glutes and lift your hips until your body forms a straight line, then lower.' },
  { id: 'knee-sl-balance', name: 'Single-Leg Balance', area: 'knee', emoji: '🦩', level: 'challenging', sets: 3, holdSeconds: 30, how: 'Stand on the affected leg near a counter. Balance without holding on. Progress by closing your eyes.' },

  // Shoulder
  { id: 'sh-pendulum', name: 'Pendulum Swings', area: 'shoulder', emoji: '💪', level: 'gentle', sets: 2, holdSeconds: 30, how: 'Lean forward, supporting yourself on a table. Let the affected arm hang and swing it gently in small circles.' },
  { id: 'sh-wall-slides', name: 'Wall Slides', area: 'shoulder', emoji: '🧱', level: 'gentle', sets: 3, reps: 10, how: 'Face a wall with forearms on it. Slide your arms up the wall as far as comfortable, then lower slowly.' },
  { id: 'sh-ext-rotation', name: 'Band External Rotation', area: 'shoulder', emoji: '💪', level: 'moderate', sets: 3, reps: 12, how: 'Elbow at your side bent 90°, hold a band. Rotate your forearm outward keeping the elbow tucked, then return slowly.' },
  { id: 'sh-rows', name: 'Band Rows', area: 'shoulder', emoji: '🚣', level: 'moderate', sets: 3, reps: 12, how: 'Anchor a band at chest height. Pull the handles toward you, squeezing your shoulder blades together.' },
  { id: 'sh-scaption', name: 'Scaption Raise', area: 'shoulder', emoji: '💪', level: 'moderate', sets: 3, reps: 10, how: 'Raise your arms at a 30° angle forward of your sides (thumbs up) to shoulder height, then lower with control.' },
  { id: 'sh-sleeper', name: 'Sleeper Stretch', area: 'shoulder', emoji: '😴', level: 'gentle', sets: 3, holdSeconds: 30, how: 'Lie on the affected side, arm at 90°. Gently press the forearm toward the floor until you feel a stretch in the back of the shoulder.' },

  // Back
  { id: 'back-cat-cow', name: 'Cat–Cow', area: 'back', emoji: '🐈', level: 'gentle', sets: 2, reps: 10, how: 'On hands and knees, slowly round your back up toward the ceiling, then let it sag down while lifting your head.' },
  { id: 'back-knee-chest', name: 'Knee to Chest', area: 'back', emoji: '🧘', level: 'gentle', sets: 3, holdSeconds: 20, how: 'Lie on your back. Pull one knee toward your chest until you feel a comfortable stretch in your lower back.' },
  { id: 'back-pelvic-tilt', name: 'Pelvic Tilts', area: 'back', emoji: '🧘', level: 'gentle', sets: 3, reps: 12, how: 'Lie on your back, knees bent. Flatten your lower back into the floor by tightening your abdominals, then release.' },
  { id: 'back-bird-dog', name: 'Bird Dog', area: 'back', emoji: '🐕', level: 'moderate', sets: 3, reps: 10, how: 'On hands and knees, extend the opposite arm and leg until level with your back. Hold briefly, return, and switch sides.' },
  { id: 'back-dead-bug', name: 'Dead Bug', area: 'back', emoji: '🪲', level: 'moderate', sets: 3, reps: 10, how: 'Lie on your back, arms up, knees at 90°. Lower the opposite arm and leg toward the floor without arching your back.' },
  { id: 'back-side-plank', name: 'Side Plank (Knees)', area: 'back', emoji: '🛹', level: 'challenging', sets: 3, holdSeconds: 20, how: 'Lie on your side, knees bent. Prop up on your forearm and lift your hips so your trunk is straight. Hold.' },

  // Ankle
  { id: 'ank-alphabet', name: 'Ankle Alphabet', area: 'ankle', emoji: '🔤', level: 'gentle', sets: 2, reps: 1, how: 'Seated, trace every letter of the alphabet in the air with your big toe, moving only your ankle.' },
  { id: 'ank-towel-stretch', name: 'Towel Calf Stretch', area: 'ankle', emoji: '🧖', level: 'gentle', sets: 3, holdSeconds: 30, how: 'Sit with your leg straight. Loop a towel around the ball of your foot and gently pull your toes toward you.' },
  { id: 'ank-band-eversion', name: 'Band Eversion', area: 'ankle', emoji: '🦶', level: 'moderate', sets: 3, reps: 12, how: 'With a band looped around your forefoot, rotate the foot outward against the resistance, then return slowly.' },
  { id: 'ank-heel-raises', name: 'Heel Raises', area: 'ankle', emoji: '🦶', level: 'moderate', sets: 3, reps: 12, how: 'Stand holding a counter. Rise up onto the balls of your feet, pause, then lower slowly over 3 seconds.' },
  { id: 'ank-sl-balance', name: 'Single-Leg Balance', area: 'ankle', emoji: '🦩', level: 'challenging', sets: 3, holdSeconds: 30, how: 'Stand on the affected leg near a counter. Balance without holding on. Progress to standing on a pillow.' },
  { id: 'ank-hops', name: 'Gentle Hops', area: 'ankle', emoji: '🐇', level: 'challenging', sets: 3, reps: 10, how: 'Hop softly in place on both feet, landing quietly with bent knees. Progress to single-leg when pain-free.' },

  // Hip
  { id: 'hip-clamshell', name: 'Clamshells', area: 'hip', emoji: '🦪', level: 'gentle', sets: 3, reps: 12, how: 'Lie on your side, knees bent, feet together. Lift the top knee while keeping your feet touching, then lower slowly.' },
  { id: 'hip-bridge', name: 'Glute Bridge', area: 'hip', emoji: '🌉', level: 'gentle', sets: 3, reps: 12, how: 'Lie on your back with knees bent. Squeeze your glutes and lift your hips until your body forms a straight line, then lower.' },
  { id: 'hip-flexor-stretch', name: 'Hip Flexor Stretch', area: 'hip', emoji: '🧎', level: 'gentle', sets: 3, holdSeconds: 30, how: 'Kneel on one knee in a lunge. Tuck your pelvis and shift forward until you feel a stretch at the front of the hip.' },
  { id: 'hip-abduction', name: 'Side-Lying Leg Raise', area: 'hip', emoji: '🦵', level: 'moderate', sets: 3, reps: 12, how: 'Lie on your side with legs straight. Lift the top leg toward the ceiling keeping it in line with your body, then lower.' },
  { id: 'hip-sit-stand', name: 'Sit-to-Stand', area: 'hip', emoji: '🪑', level: 'moderate', sets: 3, reps: 10, how: 'From a chair, stand up without using your hands, then sit back down slowly with control.' },
  { id: 'hip-monster-walk', name: 'Banded Side Steps', area: 'hip', emoji: '🦖', level: 'challenging', sets: 3, reps: 10, how: 'With a band around your thighs, take slow sideways steps in a slight squat, keeping tension on the band.' },

  // Neck
  { id: 'neck-chin-tuck', name: 'Chin Tucks', area: 'neck', emoji: '🐢', level: 'gentle', sets: 3, reps: 10, how: 'Sitting tall, glide your chin straight back (making a double chin) without tilting your head. Hold 3 seconds.' },
  { id: 'neck-rotation', name: 'Neck Rotations', area: 'neck', emoji: '↪️', level: 'gentle', sets: 2, reps: 10, how: 'Slowly turn your head to look over one shoulder as far as comfortable, return to center, then the other side.' },
  { id: 'neck-side-stretch', name: 'Upper Trap Stretch', area: 'neck', emoji: '🧘', level: 'gentle', sets: 3, holdSeconds: 20, how: 'Gently tilt your ear toward one shoulder, using your hand for light overpressure, until you feel a stretch on the opposite side.' },
  { id: 'neck-isometrics', name: 'Neck Isometrics', area: 'neck', emoji: '✋', level: 'moderate', sets: 3, holdSeconds: 5, how: 'Press your palm against your forehead and resist with your neck without moving. Repeat to the back and each side.' },
  { id: 'neck-scap-squeeze', name: 'Shoulder Blade Squeezes', area: 'neck', emoji: '🦋', level: 'moderate', sets: 3, reps: 12, how: 'Sitting tall, squeeze your shoulder blades back and down as if holding a pencil between them. Hold 5 seconds.' },

  // Wrist
  { id: 'wr-flexor-stretch', name: 'Wrist Flexor Stretch', area: 'wrist', emoji: '🤲', level: 'gentle', sets: 3, holdSeconds: 20, how: 'Straighten your arm, palm up. Use the other hand to gently bend the wrist down and back until you feel a stretch.' },
  { id: 'wr-extensor-stretch', name: 'Wrist Extensor Stretch', area: 'wrist', emoji: '🤲', level: 'gentle', sets: 3, holdSeconds: 20, how: 'Straighten your arm, palm down. Use the other hand to gently bend the wrist down until you feel a stretch on top.' },
  { id: 'wr-tendon-glides', name: 'Tendon Glides', area: 'wrist', emoji: '🖐️', level: 'gentle', sets: 2, reps: 10, how: 'Move your fingers through a sequence: straight, hook fist, full fist, tabletop, straight again. Move slowly.' },
  { id: 'wr-curls', name: 'Wrist Curls', area: 'wrist', emoji: '🏋️', level: 'moderate', sets: 3, reps: 12, how: 'Forearm supported on a table, palm up, holding a light weight. Curl the wrist up, then lower slowly.' },
  { id: 'wr-grip', name: 'Grip Squeezes', area: 'wrist', emoji: '🎾', level: 'moderate', sets: 3, reps: 12, how: 'Squeeze a soft ball or rolled towel firmly for 5 seconds, then fully relax your hand.' },
];

export const GUIDES: Record<BodyArea, InjuryGuide> = {
  knee: {
    area: 'knee',
    label: 'Knee',
    emoji: '🦵',
    conditions: ['Runner’s knee (PFPS)', 'ACL recovery', 'Meniscus injury', 'Patellar tendinopathy', 'Post-surgery rehab', 'General knee pain'],
    overview:
      'The knee is a hinge joint stabilized by ligaments and powered by the quadriceps, hamstrings, and glutes. Most knee rehab focuses on rebuilding strength and control around the joint — strong muscles absorb load so the joint doesn’t have to.',
    sections: [
      { title: 'Why these exercises work', body: 'Quad and glute strengthening reduces stress on the kneecap and supports the joint through daily movement. Balance work retrains the small, fast corrections your knee relies on to stay stable.' },
      { title: 'What recovery looks like', body: 'Early weeks focus on gentle activation and range of motion. As pain settles, load increases through squats and step-ups. Mild discomfort (≤3/10) during exercise is normal; sharp pain or swelling that lasts into the next day means scale back.' },
      { title: 'Helpful habits', body: 'Avoid long periods of full rest — motion is lotion. Warm up before sessions, ice after if swollen, and progress gradually: about 10% more load or reps per week.' },
      { title: 'When to check in with your physio', body: 'Locking, giving way, significant swelling, or pain that worsens week over week are signs to book a visit rather than push through.' },
    ],
  },
  shoulder: {
    area: 'shoulder',
    label: 'Shoulder',
    emoji: '💪',
    conditions: ['Rotator cuff injury', 'Frozen shoulder', 'Shoulder impingement', 'Post-dislocation rehab', 'Post-surgery rehab', 'General shoulder pain'],
    overview:
      'The shoulder trades stability for mobility — it’s the most mobile joint in the body, held together largely by the rotator cuff muscles. Rehab rebuilds cuff strength and shoulder-blade control so the joint moves smoothly without pinching.',
    sections: [
      { title: 'Why these exercises work', body: 'Pendulums and wall slides restore range without straining healing tissue. Band rotations and rows strengthen the rotator cuff and the muscles that position your shoulder blade — the foundation of pain-free overhead movement.' },
      { title: 'What recovery looks like', body: 'Expect range of motion to return before strength. Stiffness in the morning is common early on. Consistency beats intensity: short daily sessions outperform occasional hard ones.' },
      { title: 'Helpful habits', body: 'Avoid sleeping directly on the affected shoulder early in recovery. Keep elbows below shoulder height for loaded movements until cleared. Posture breaks during desk work reduce impingement.' },
      { title: 'When to check in with your physio', body: 'Night pain that wakes you regularly, rapidly decreasing range, or numbness/tingling down the arm warrant a visit.' },
    ],
  },
  back: {
    area: 'back',
    label: 'Lower Back',
    emoji: '🧘',
    conditions: ['Muscle strain', 'Disc-related pain', 'Sciatica', 'Chronic low back pain', 'Post-surgery rehab', 'General back pain'],
    overview:
      'The lower back is built to move and bear load. Most episodes of back pain improve substantially within weeks, and gentle movement speeds that up — modern rehab favors graded activity over bed rest.',
    sections: [
      { title: 'Why these exercises work', body: 'Cat–cow and knee-to-chest restore confidence in movement. Bird dog and dead bug build deep core endurance that supports the spine during lifting and twisting — without crunching or straining it.' },
      { title: 'What recovery looks like', body: 'Pain often fluctuates day to day; the trend over weeks is what matters. Flare-ups after new activities are normal and usually settle in 24–48 hours.' },
      { title: 'Helpful habits', body: 'Change positions often — your next posture is your best posture. Keep walking daily. Lift with confidence using your legs, but don’t fear bending; the spine is robust.' },
      { title: 'When to check in with your physio', body: 'Pain radiating below the knee, progressive leg weakness, or numbness in the saddle area need prompt professional review.' },
    ],
  },
  ankle: {
    area: 'ankle',
    label: 'Ankle',
    emoji: '🦶',
    conditions: ['Ankle sprain', 'Achilles tendinopathy', 'Post-fracture rehab', 'Chronic instability', 'General ankle pain'],
    overview:
      'Ankle sprains heal, but the balance sensors (proprioceptors) in the ligaments need retraining — skipping that step is why sprains so often recur. Rehab restores motion, strength, and most importantly, balance.',
    sections: [
      { title: 'Why these exercises work', body: 'Alphabet and stretching restore range early. Band work and heel raises rebuild the muscles that guard the joint. Balance drills retrain the reflexes that prevent re-sprain on uneven ground.' },
      { title: 'What recovery looks like', body: 'Swelling can persist for weeks even as function improves — that’s normal. Strength and balance milestones matter more than how the ankle looks.' },
      { title: 'Helpful habits', body: 'Elevate and move the ankle often in early days. Wear supportive shoes during recovery. Progress balance work by closing eyes or standing on a cushion.' },
      { title: 'When to check in with your physio', body: 'Inability to bear weight, bony tenderness, or an ankle that still feels unstable after 6 weeks of consistent rehab deserves review.' },
    ],
  },
  hip: {
    area: 'hip',
    label: 'Hip',
    emoji: '🦴',
    conditions: ['Hip bursitis', 'Gluteal tendinopathy', 'Hip impingement (FAI)', 'Post-replacement rehab', 'General hip pain'],
    overview:
      'The hip is a deep ball-and-socket joint surrounded by some of the body’s strongest muscles. Most hip pain responds well to progressive glute strengthening, which improves how load is shared across the joint.',
    sections: [
      { title: 'Why these exercises work', body: 'Clamshells and side-lying raises target the gluteus medius — the muscle that keeps your pelvis level when you walk. Bridges and sit-to-stands build the power needed for stairs and getting up from chairs.' },
      { title: 'What recovery looks like', body: 'Tendon-related hip pain improves slowly and rewards consistency — expect gradual gains over 8–12 weeks rather than overnight change.' },
      { title: 'Helpful habits', body: 'Avoid sitting cross-legged or lying on the painful side if it flares symptoms. Break up long sitting. Walking is excellent medicine in moderate doses.' },
      { title: 'When to check in with your physio', body: 'Groin pain with weight-bearing, night pain that disturbs sleep consistently, or a sense of catching/locking should be assessed.' },
    ],
  },
  neck: {
    area: 'neck',
    label: 'Neck',
    emoji: '🦒',
    conditions: ['Tech neck / postural pain', 'Whiplash recovery', 'Cervical radiculopathy', 'Tension headaches', 'General neck pain'],
    overview:
      'Neck pain is rarely about damage — it’s usually about sensitized, deconditioned muscles. Gentle movement and graded strengthening calm symptoms and rebuild the endurance your neck needs for daily life.',
    sections: [
      { title: 'Why these exercises work', body: 'Chin tucks activate the deep neck flexors that support your head’s posture. Isometrics build strength without provocative movement, and shoulder-blade work unloads the upper traps that often carry the tension.' },
      { title: 'What recovery looks like', body: 'Movement may feel guarded at first; range typically improves before the ache fully fades. Headaches from the neck often improve as strength returns.' },
      { title: 'Helpful habits', body: 'Raise screens to eye level and take micro-breaks every 30–45 minutes. A supportive pillow that keeps your neck neutral helps morning symptoms.' },
      { title: 'When to check in with your physio', body: 'Pain, numbness, or weakness radiating into the arm or hand, dizziness, or pain after trauma should be professionally assessed.' },
    ],
  },
  wrist: {
    area: 'wrist',
    label: 'Wrist & Hand',
    emoji: '✋',
    conditions: ['Carpal tunnel syndrome', 'Wrist tendinopathy', 'Post-fracture rehab', 'De Quervain’s', 'General wrist pain'],
    overview:
      'The wrist and hand pack dozens of tendons through narrow tunnels, so irritation from repetitive load is common. Rehab combines tendon mobility, gentle stretching, and progressive grip strengthening.',
    sections: [
      { title: 'Why these exercises work', body: 'Tendon glides keep tissues moving freely through their tunnels. Stretches relieve tension at the forearm, and curls and grip work rebuild the capacity to type, lift, and carry without flare-ups.' },
      { title: 'What recovery looks like', body: 'Repetitive-strain symptoms improve gradually as tissue capacity rises above daily demand. Track how long you can work before symptoms appear — that window growing is real progress.' },
      { title: 'Helpful habits', body: 'Keep wrists neutral while typing, soften your grip on phones and tools, and sprinkle stretch breaks through the day rather than saving them all for one session.' },
      { title: 'When to check in with your physio', body: 'Night numbness that shakes out in the morning, weakening grip, or visible swelling along a tendon are worth a professional look.' },
    ],
  },
};

export const AREAS: { area: BodyArea; label: string; emoji: string }[] = (
  Object.values(GUIDES)
).map((g) => ({ area: g.area, label: g.label, emoji: g.emoji }));

export function exercisesForArea(area: BodyArea): Exercise[] {
  return EXERCISES.filter((e) => e.area === area);
}

export function exerciseById(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}
