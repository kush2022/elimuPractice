export interface Question {
  id: number;
  text: string;
  opts: string[];
  correct: number;
  diff: "easy" | "medium" | "hard";
  explanation: string;
  diagram?: string;
}

export interface SubStrand {
  name: string;
  mastery: number;
  qs: number;
  status: "mastered" | "progressing" | "struggling";
}

export interface Strand {
  num: string;
  name: string;
  mastery: number;
  substrands: SubStrand[];
  questions: Record<string, Question[]>;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  lightColor: string;
  icon: string;
  strands: number;
  mastery: number;
  strandList?: Strand[];
}

export interface GradeData {
  subjects: Subject[];
}

function cloneGrade(source: GradeData): GradeData {
  return JSON.parse(JSON.stringify(source));
}

const grade6: GradeData = {
  subjects: [
    {
      id: "maths", name: "Mathematics", color: "#1D4ED8", lightColor: "#EFF6FF",
      icon: "maths",
      strands: 5, mastery: 64,
      strandList: [
        {
          num: "1", name: "Numbers", mastery: 75, substrands: [
            { name: "Place value (up to millions)", mastery: 90, qs: 14, status: "mastered" },
            { name: "Fractions — addition & subtraction", mastery: 72, qs: 18, status: "progressing" },
            { name: "Fractions — multiplication & division", mastery: 55, qs: 16, status: "progressing" },
            { name: "Decimals and percentages", mastery: 68, qs: 12, status: "progressing" },
          ],
          questions: {
            "Place value (up to millions)": [
              { id: 1, text: "What is the place value of digit 4 in the number 3,482,195?", opts: ["Hundreds", "Thousands", "Hundred thousands", "Millions"], correct: 2, diff: "easy", explanation: "In 3,482,195, the digits are: 3 (millions), 4 (hundred thousands), 8 (ten thousands), 2 (thousands), 1 (hundreds), 9 (tens), 5 (ones). So 4 is in the hundred thousands place." },
              { id: 2, text: "Write 605,037 in words.", opts: ["Six hundred five thousand thirty-seven", "Six hundred five thousand and thirty-seven", "Six hundred and five thousand thirty-seven", "Six hundred five thousand three hundred seven"], correct: 0, diff: "medium", explanation: "605,037 = 600,000 + 5,000 + 30 + 7 = six hundred five thousand thirty-seven." },
              { id: 3, text: "Which digit is in the ten thousands place in 7,296,451?", opts: ["7", "2", "9", "6"], correct: 2, diff: "medium", explanation: "7,296,451: 7 (millions), 2 (hundred thousands), 9 (ten thousands), 6 (thousands), 4 (hundreds), 5 (tens), 1 (ones). The ten thousands digit is 9." },
              { id: 4, text: "A school library has 1,285,634 books. Rounded to the nearest hundred thousand, how many books are there?", opts: ["1,200,000", "1,300,000", "1,280,000", "1,290,000"], correct: 1, diff: "hard", explanation: "1,285,634 — the hundred thousands digit is 2, the ten thousands digit is 8 ≥ 5, so we round up. 1,200,000 + 100,000 = 1,300,000." },
            ],
            "Fractions — addition & subtraction": [
              { id: 1, text: "What is ⅓ + ¼?", opts: ["2/7", "7/12", "2/12", "1/7"], correct: 1, diff: "easy", explanation: "Find LCM of 3 and 4 = 12. ⅓ = 4/12, ¼ = 3/12. So 4/12 + 3/12 = 7/12." },
              { id: 2, text: "A farmer planted ⅗ of his farm with maize and ⅕ with beans. What fraction of the farm is planted?", opts: ["4/5", "3/25", "4/10", "3/5"], correct: 0, diff: "medium", explanation: "The denominators are the same (5). 3/5 + 1/5 = 4/5 of the farm is planted." },
              { id: 3, text: "Mary had ¾ kg of sugar. She used ⅓ kg for baking. How much sugar is left?", opts: ["5/12 kg", "1/2 kg", "7/12 kg", "1/4 kg"], correct: 0, diff: "medium", explanation: "LCM of 4 and 3 = 12. ¾ = 9/12, ⅓ = 4/12. 9/12 − 4/12 = 5/12 kg is left." },
              { id: 4, text: "A piece of land measures 2½ acres. Another adjacent piece measures 1¾ acres. What is the total area?", opts: ["3¼ acres", "4¼ acres", "3¾ acres", "4½ acres"], correct: 1, diff: "hard", explanation: "2½ = 2 + ½ = 4/2 + ½ = 5/2 = 10/4. 1¾ = 1 + ¾ = 4/4 + ¾ = 7/4. Total = 10/4 + 7/4 = 17/4 = 4¼ acres." },
            ],
            "Fractions — multiplication & division": [
              { id: 1, text: "What is ¾ × ⅔?", opts: ["½", "¼", "⅜", "⅙"], correct: 0, diff: "medium", explanation: "Multiply numerators (3×2=6) and denominators (4×3=12) to get 6/12, which simplifies to ½." },
              { id: 2, text: "Divide ⅝ ÷ ¼. What is the result?", opts: ["5/32", "2½", "1⅛", "4"], correct: 1, diff: "medium", explanation: "Dividing by a fraction means multiplying by its reciprocal: ⅝ × 4/1 = 20/8 = 2½." },
              { id: 3, text: "A ribbon is ⅗ m long. It is cut into pieces each ⅙ m long. How many pieces?", opts: ["2", "3", "3.6", "4"], correct: 1, diff: "hard", explanation: "3/5 ÷ 1/6 = 3/5 × 6 = 18/5 = 3.6. Since we need whole pieces, the answer is 3 complete pieces." },
            ],
            "Decimals and percentages": [
              { id: 1, text: "Write 0.75 as a percentage.", opts: ["7.5%", "75%", "0.75%", "750%"], correct: 1, diff: "easy", explanation: "To convert a decimal to a percentage, multiply by 100. 0.75 × 100 = 75%." },
              { id: 2, text: "What is 0.6 + 0.34?", opts: ["0.94", "0.64", "0.9", "1.0"], correct: 0, diff: "medium", explanation: "0.6 is the same as 0.60. 0.60 + 0.34 = 0.94." },
              { id: 3, text: "A bag of maize weighs 2.5 kg. A bag of beans weighs 0.8 kg less. What is the weight of the beans?", opts: ["1.7 kg", "1.6 kg", "3.3 kg", "0.17 kg"], correct: 0, diff: "medium", explanation: "2.5 − 0.8 = 1.7 kg. The beans weigh 1.7 kg." },
              { id: 4, text: "In a school of 800 pupils, 65% are boys. How many girls are in the school?", opts: ["520", "280", "360", "480"], correct: 1, diff: "hard", explanation: "65% boys means 35% girls. 35% of 800 = 0.35 × 800 = 280 girls." },
            ],
          },
        },
        {
          num: "2", name: "Measurements", mastery: 60, substrands: [
            { name: "Area of composite shapes", mastery: 50, qs: 10, status: "struggling" },
            { name: "Volume of cuboids", mastery: 65, qs: 12, status: "progressing" },
            { name: "Speed, distance and time", mastery: 45, qs: 14, status: "struggling" },
            { name: "Time — 24-hour clock", mastery: 80, qs: 8, status: "mastered" },
          ],
          questions: {},
        },
        {
          num: "3", name: "Geometry", mastery: 58, substrands: [
            { name: "Angles on a straight line", mastery: 82, qs: 10, status: "mastered" },
            { name: "Properties of triangles", mastery: 55, qs: 12, status: "progressing" },
            { name: "Circles — circumference & area", mastery: 40, qs: 14, status: "struggling" },
          ],
          questions: {
            "Angles on a straight line": [
              {
                id: 1, text: "What is the value of angle x?", opts: ["120°", "60°", "180°", "90°"], correct: 0, diff: "easy",
                diagram: `<svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="80" x2="190" y2="80" stroke="#1A1A1A"/><line x1="100" y1="80" x2="40" y2="20" stroke="#2563EB"/><circle cx="100" cy="80" r="3" fill="#2563EB"/><text x="105" y="75" font-size="11" fill="#6B7280" stroke="none">60°</text><text x="60" y="40" font-size="13" fill="#FF5A2E" stroke="none" font-weight="bold">x</text></svg>`,
                explanation: "Angles on a straight line add up to 180°. So x + 60° = 180°. Therefore x = 180° − 60° = 120°.",
              },
              {
                id: 2, text: "Find the value of angle y.", opts: ["45°", "135°", "55°", "125°"], correct: 1, diff: "medium",
                diagram: `<svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="80" x2="190" y2="80" stroke="#1A1A1A"/><line x1="60" y1="80" x2="100" y2="10" stroke="#2563EB"/><circle cx="60" cy="80" r="3" fill="#2563EB"/><text x="80" y="70" font-size="11" fill="#6B7280" stroke="none">45°</text><text x="115" y="55" font-size="13" fill="#FF5A2E" stroke="none" font-weight="bold">y</text></svg>`,
                explanation: "Angles on a straight line sum to 180°. 45° + y = 180°. So y = 180° − 45° = 135°.",
              },
              {
                id: 3, text: "Three angles on a straight line are a, 2a, and 3a. What is the value of a?", opts: ["30°", "60°", "45°", "15°"], correct: 0, diff: "hard",
                diagram: `<svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="80" x2="190" y2="80" stroke="#1A1A1A"/><line x1="50" y1="80" x2="40" y2="15" stroke="#2563EB"/><line x1="100" y1="80" x2="100" y2="10" stroke="#10B981"/><line x1="150" y1="80" x2="170" y2="20" stroke="#8B5CF6"/><text x="20" y="42" font-size="12" fill="#FF5A2E" stroke="none" font-weight="bold">a</text><text x="80" y="30" font-size="12" fill="#FF5A2E" stroke="none" font-weight="bold">2a</text><text x="140" y="35" font-size="12" fill="#FF5A2E" stroke="none" font-weight="bold">3a</text></svg>`,
                explanation: "The three angles lie on a straight line, so a + 2a + 3a = 180°. This gives 6a = 180°, so a = 30°.",
              },
            ],
            "Properties of triangles": [
              {
                id: 1, text: "What type of triangle is shown?", opts: ["Equilateral", "Isosceles", "Scalene", "Right-angled"], correct: 1, diff: "easy",
                diagram: `<svg viewBox="0 0 150 120" fill="none" stroke="currentColor" stroke-width="2"><path d="M75 10 L20 110 L130 110 Z" stroke="#2563EB" fill="#EFF6FF"/><line x1="75" y1="10" x2="75" y2="110" stroke="#10B981" stroke-dasharray="4"/><text x="22" y="90" font-size="12" fill="#6B7280" stroke="none">40°</text><text x="110" y="90" font-size="12" fill="#6B7280" stroke="none">40°</text></svg>`,
                explanation: "Two angles are equal (both 40°), so the sides opposite them are equal. A triangle with two equal sides is isosceles.",
              },
              {
                id: 2, text: "What is the value of angle z in this triangle?", opts: ["70°", "60°", "50°", "80°"], correct: 2, diff: "medium",
                diagram: `<svg viewBox="0 0 150 120" fill="none" stroke="currentColor" stroke-width="2"><path d="M75 10 L15 110 L135 110 Z" stroke="#2563EB" fill="#EFF6FF"/><text x="55" y="88" font-size="11" fill="#6B7280" stroke="none">60°</text><text x="115" y="50" font-size="13" fill="#FF5A2E" stroke="none" font-weight="bold">z</text><text x="15" y="40" font-size="11" fill="#6B7280" stroke="none">70°</text></svg>`,
                explanation: "The three angles of a triangle sum to 180°. z + 70° + 60° = 180°. So z = 180° − 130° = 50°.",
              },
              {
                id: 3, text: "A triangle has angles 45°, 45°, and 90°. What is the correct name for this triangle?", opts: ["Equilateral", "Isosceles right-angled", "Scalene", "Obtuse"], correct: 1, diff: "medium",
                diagram: `<svg viewBox="0 0 150 120" fill="none" stroke="currentColor" stroke-width="2"><path d="M75 10 L75 110 L135 110 Z" stroke="#2563EB" fill="#EFF6FF"/><rect x="75" y="97" width="10" height="10" fill="#10B981" opacity="0.5"/><text x="50" y="35" font-size="11" fill="#6B7280" stroke="none">45°</text><text x="90" y="70" font-size="11" fill="#6B7280" stroke="none">45°</text></svg>`,
                explanation: "Two angles equal (45° each) means it is isosceles. A 90° angle means it is right-angled. So it is an isosceles right-angled triangle.",
              },
            ],
            "Circles — circumference & area": [
              {
                id: 1, text: "What is the circumference of a circle with radius 7 cm? (Use π = 22/7)", opts: ["44 cm", "38 cm", "22 cm", "154 cm"], correct: 0, diff: "medium",
                diagram: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="40" stroke="#2563EB" fill="#EFF6FF"/><line x1="60" y1="60" x2="100" y2="60" stroke="#FF5A2E" stroke-width="1.5"/><circle cx="60" cy="60" r="2" fill="#FF5A2E"/><text x="70" y="55" font-size="11" fill="#FF5A2E" stroke="none" font-weight="bold">7 cm</text></svg>`,
                explanation: "Circumference = 2πr = 2 × 22/7 × 7 = 2 × 22 = 44 cm.",
              },
              {
                id: 2, text: "The diameter of a circle is 14 cm. What is its area? (Use π = 22/7)", opts: ["154 cm²", "44 cm²", "308 cm²", "77 cm²"], correct: 0, diff: "medium",
                diagram: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="40" stroke="#2563EB" fill="#EFF6FF"/><line x1="20" y1="60" x2="100" y2="60" stroke="#10B981" stroke-width="1.5"/><circle cx="60" cy="60" r="2" fill="#10B981"/><text x="45" y="98" font-size="11" fill="#10B981" stroke="none" font-weight="bold">d = 14 cm</text></svg>`,
                explanation: "Radius = diameter ÷ 2 = 7 cm. Area = πr² = 22/7 × 7 × 7 = 22 × 7 = 154 cm².",
              },
              {
                id: 3, text: "A circle has circumference 88 cm. What is its diameter? (Use π = 22/7)", opts: ["14 cm", "28 cm", "21 cm", "7 cm"], correct: 1, diff: "hard",
                diagram: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="40" stroke="#2563EB" fill="#EFF6FF"/><line x1="60" y1="60" x2="60" y2="20" stroke="#8B5CF6" stroke-width="1.5"/><text x="65" y="35" font-size="11" fill="#8B5CF6" stroke="none" font-weight="bold">r</text><text x="30" y="25" font-size="10" fill="#6B7280" stroke="none">C = 88 cm</text></svg>`,
                explanation: "Circumference = πd, so d = C ÷ π = 88 ÷ 22/7 = 88 × 7/22 = 4 × 7 = 28 cm.",
              },
            ],
          },
        },
        {
          num: "4", name: "Data handling", mastery: 70, substrands: [
            { name: "Frequency tables", mastery: 78, qs: 8, status: "progressing" },
            { name: "Bar graphs and pie charts", mastery: 65, qs: 12, status: "progressing" },
            { name: "Mean, mode and median", mastery: 55, qs: 14, status: "progressing" },
          ],
          questions: {},
        },
        {
          num: "5", name: "Algebra", mastery: 50, substrands: [
            { name: "Patterns and sequences", mastery: 70, qs: 10, status: "progressing" },
            { name: "Simple equations", mastery: 40, qs: 14, status: "struggling" },
            { name: "Forming algebraic expressions", mastery: 35, qs: 12, status: "struggling" },
          ],
          questions: {},
        },
      ],
    },
    {
      id: "sci", name: "Integrated Science", color: "#1A7A4A", lightColor: "#E8F5EE",
      icon: "science", strands: 4, mastery: 58,
    },
    {
      id: "eng", name: "English", color: "#7C3AED", lightColor: "#F5F3FF",
      icon: "english", strands: 5, mastery: 72,
    },
    {
      id: "sw", name: "Kiswahili", color: "#D97706", lightColor: "#FEF3C7",
      icon: "kiswahili", strands: 4, mastery: 65,
    },
    {
      id: "ss", name: "Social Studies", color: "#0EA5E9", lightColor: "#E0F2FE",
      icon: "social", strands: 4, mastery: 70,
    },
  ],
};

const grade7: GradeData = {
  subjects: [
    {
      id: "maths", name: "Mathematics", color: "#1D4ED8", lightColor: "#EFF6FF",
      icon: "maths",
      strands: 5, mastery: 68,
      strandList: [
        {
          num: "1", name: "Numbers", mastery: 78, substrands: [
            { name: "Integers — operations", mastery: 85, qs: 16, status: "mastered" },
            { name: "Rational numbers", mastery: 70, qs: 14, status: "progressing" },
            { name: "Powers and roots", mastery: 60, qs: 12, status: "progressing" },
            { name: "Rates, ratio and proportion", mastery: 75, qs: 16, status: "progressing" },
          ],
          questions: {
            "Powers and roots": [
              { id: 1, text: "What is 5³ (5 to the power of 3)?", opts: ["15", "125", "25", "1000"], correct: 1, diff: "easy", explanation: "5³ means 5 × 5 × 5 = 25 × 5 = 125." },
              { id: 2, text: "Find √144.", opts: ["12", "14", "11", "13"], correct: 0, diff: "easy", explanation: "12 × 12 = 144, so √144 = 12." },
              { id: 3, text: "Which is larger: 2⁵ or 5²?", opts: ["2⁵ (32)", "5² (25)", "They are equal", "Cannot tell"], correct: 0, diff: "medium", explanation: "2⁵ = 32 and 5² = 25. Therefore 2⁵ is larger." },
              { id: 4, text: "A square room has an area of 196 m². What is the length of one wall?", opts: ["13 m", "14 m", "15 m", "16 m"], correct: 1, diff: "hard", explanation: "Area = side². So side = √196 = 14 m." },
            ],
          },
        },
        {
          num: "2", name: "Algebra", mastery: 58, substrands: [
            { name: "Algebraic expressions — simplifying", mastery: 65, qs: 14, status: "progressing" },
            { name: "Linear equations (one variable)", mastery: 50, qs: 16, status: "struggling" },
            { name: "Linear inequalities", mastery: 42, qs: 12, status: "struggling" },
            { name: "Forming equations from word problems", mastery: 38, qs: 14, status: "struggling" },
          ],
          questions: {
            "Linear equations (one variable)": [
              { id: 1, text: "Solve: 3x + 7 = 22", opts: ["x = 5", "x = 9", "x = 4", "x = 6"], correct: 0, diff: "medium", explanation: "Subtract 7 from both sides: 3x = 15. Then divide by 3: x = 5." },
              { id: 2, text: "If 2y − 4 = 10, what is y?", opts: ["3", "5", "7", "8"], correct: 2, diff: "medium", explanation: "Add 4 to both sides: 2y = 14. Divide by 2: y = 7." },
              { id: 3, text: "A shopkeeper has n mangoes. After selling 23 he has 41 left. Write and solve the equation.", opts: ["n = 18", "n = 64", "n = 56", "n = 60"], correct: 1, diff: "hard", explanation: "n − 23 = 41, so n = 41 + 23 = 64." },
            ],
          },
        },
        {
          num: "3", name: "Measurements", mastery: 65, substrands: [
            { name: "Area — triangles and quadrilaterals", mastery: 72, qs: 14, status: "progressing" },
            { name: "Surface area of solids", mastery: 55, qs: 12, status: "progressing" },
            { name: "Volume — prisms and cylinders", mastery: 48, qs: 14, status: "struggling" },
            { name: "Money and financial literacy", mastery: 82, qs: 10, status: "mastered" },
          ],
          questions: {},
        },
        {
          num: "4", name: "Geometry", mastery: 60, substrands: [
            { name: "Angle properties — parallel lines", mastery: 68, qs: 12, status: "progressing" },
            { name: "Congruence and similarity", mastery: 50, qs: 14, status: "struggling" },
            { name: "Construction of geometrical figures", mastery: 55, qs: 10, status: "progressing" },
            { name: "Coordinates and the Cartesian plane", mastery: 62, qs: 12, status: "progressing" },
          ],
          questions: {},
        },
        {
          num: "5", name: "Statistics & Probability", mastery: 72, substrands: [
            { name: "Mean, mode and median from tables", mastery: 78, qs: 14, status: "progressing" },
            { name: "Probability — basic events", mastery: 65, qs: 12, status: "progressing" },
            { name: "Frequency distribution tables", mastery: 70, qs: 10, status: "progressing" },
          ],
          questions: {},
        },
      ],
    },
    {
      id: "sci", name: "Integrated Science", color: "#1A7A4A", lightColor: "#E8F5EE",
      icon: "science", strands: 4, mastery: 55,
    },
    {
      id: "eng", name: "English", color: "#7C3AED", lightColor: "#F5F3FF",
      icon: "english", strands: 5, mastery: 76,
    },
    {
      id: "sw", name: "Kiswahili", color: "#D97706", lightColor: "#FEF3C7",
      icon: "kiswahili", strands: 4, mastery: 68,
    },
    {
      id: "ss", name: "Social Studies", color: "#0EA5E9", lightColor: "#E0F2FE",
      icon: "social", strands: 4, mastery: 72,
    },
  ],
};

const grade8 = cloneGrade(grade7);
const grade9 = cloneGrade(grade7);

export const DATA: Record<number, GradeData> = { 6: grade6, 7: grade7, 8: grade8, 9: grade9 };
