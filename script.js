// Global Variables
let currentLanguage = 'en';
let foodDatabase = {};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeFoodDatabase();
    setupEventListeners();
    showFoodCategory('cereals');
    updateLanguageDisplay();
    

});

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            updateActiveNavLink(this);
        });
    });

    // Nutrition Form
    const nutritionForm = document.getElementById('nutritionForm');
    if (nutritionForm) {
        nutritionForm.addEventListener('submit', handleNutritionCalculation);
    }
}

// Navigation Functions
function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.classList.add('fade-in-up');
        

    } else {
        console.error('Section not found:', sectionId);
    }
}

function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Language Toggle Function
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    document.documentElement.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLanguage);
    updateLanguageDisplay();
    showFoodCategory('cereals');
}

function updateLanguageDisplay() {
    document.querySelectorAll('[data-en]').forEach(element => {
        const englishText = element.getAttribute('data-en');
        const arabicText = element.getAttribute('data-ar');
        
        if (currentLanguage === 'ar' && arabicText) {
            element.textContent = arabicText;
        } else if (englishText) {
            element.textContent = englishText;
        }
    });

    const langText = document.querySelector('.lang-text');
    if (langText) {
        langText.textContent = currentLanguage === 'en' ? 'العربية' : 'English';
    }
    

}

// Enhanced Food Database with Medical Guidelines
function initializeFoodDatabase() {
    foodDatabase = {
        cereals: {
            en: [
                {
                    name: "Iron-fortified Rice Cereal",
                    description: "Single-grain cereal, ideal for first foods. Contains 18mg iron per 100g",
                    preparation: "Mix 1 tablespoon cereal with 4-5 tablespoons breast milk/formula. Gradually thicken. Serve immediately.",
                    benefits: ["Iron (45% DV)", "Easy Digestion", "Low Allergy Risk", "B Vitamins"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 380kcal/100g, Protein: 8g, Iron: 18mg, Calcium: 270mg",
                    medicalNotes: "Recommended by WHO as first food. Prevents iron deficiency anemia."
                },
                {
                    name: "Barley Cereal (Traditional Middle Eastern)",
                    description: "Whole grain cereal rich in fiber and minerals, commonly used in Gulf countries",
                    preparation: "Cook 1/4 cup pearl barley in 1 cup water for 45 minutes. Strain and puree. Can add cardamom for flavor.",
                    benefits: ["Fiber", "Selenium", "Manganese", "Digestive Health", "Traditional Nutrition"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 354kcal/100g, Protein: 12g, Fiber: 17g, Potassium: 280mg",
                    medicalNotes: "Good for digestive development. Traditional first grain in KSA. Introduce after rice cereal."
                },
                {
                    name: "Oats Porridge",
                    description: "Heart-healthy whole grain, excellent for sustained energy",
                    preparation: "Cook 1/4 cup oats in 1 cup water/milk for 10-15 mins. Puree smooth. Can add dates paste.",
                    benefits: ["Beta-glucan", "Fiber", "Iron", "Sustained Energy"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 389kcal/100g, Protein: 17g, Fiber: 11g, Iron: 4.7mg",
                    medicalNotes: "Helps regulate blood sugar. Good for growing toddlers."
                },
                {
                    name: "Bulgur Wheat (Burghul)",
                    description: "Traditional Middle Eastern grain, pre-cooked and cracked wheat",
                    preparation: "Soak fine bulgur in hot water for 30 mins. Drain and puree with breast milk.",
                    benefits: ["Complete Grain", "Fiber", "Manganese", "Traditional Food"],
                    ageRange: "9+ months",
                    nutritionalValue: "Energy: 342kcal/100g, Protein: 12g, Fiber: 18g",
                    medicalNotes: "Traditional food in Levant/Gulf region. High in nutrients and fiber."
                },
                {
                    name: "Millet (Dukhn)",
                    description: "Ancient grain popular in Middle Eastern cuisine, naturally gluten-free",
                    preparation: "Cook 1/4 cup millet in 1 cup water for 20 minutes. Cool and puree smooth.",
                    benefits: ["Gluten-Free", "Protein", "Magnesium", "Antioxidants"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 378kcal/100g, Protein: 11g, Magnesium: 114mg",
                    medicalNotes: "Excellent for babies with wheat sensitivities. Traditional grain in Arabian Peninsula."
                }
            ],
            ar: [
                {
                    name: "حبوب الأرز المدعمة بالحديد",
                    description: "حبوب أحادية الحبة، مثالية للأطعمة الأولى. تحتوي على 18 ملغ حديد لكل 100 غرام",
                    preparation: "امزج ملعقة طعام من الحبوب مع 4-5 ملاعق من حليب الأم/الصناعي. اجعل القوام أثخن تدريجياً. قدم فوراً.",
                    benefits: ["الحديد (45% من الاحتياج اليومي)", "سهولة الهضم", "خطر حساسية منخفض", "فيتامينات ب"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 380 سعرة/100غ، البروتين: 8غ، الحديد: 18ملغ، الكالسيوم: 270ملغ",
                    medicalNotes: "موصى به من منظمة الصحة العالمية كأول طعام. يمنع فقر الدم بسبب نقص الحديد."
                },
                {
                    name: "حبوب الشعير (تقليدية شرق أوسطية)",
                    description: "حبوب كاملة غنية بالألياف والمعادن، شائعة الاستخدام في دول الخليج",
                    preparation: "اطبخ 1/4 كوب شعير لؤلؤي في كوب ماء لمدة 45 دقيقة. صفي واهرس. يمكن إضافة الهيل للنكهة.",
                    benefits: ["الألياف", "السيلينيوم", "المنغنيز", "صحة الهضم", "تغذية تقليدية"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 354 سعرة/100غ، البروتين: 12غ، الألياف: 17غ، البوتاسيوم: 280ملغ",
                    medicalNotes: "جيد لتطوير الجهاز الهضمي. حبوب تقليدية أولى في السعودية. يُقدم بعد حبوب الأرز."
                },
                {
                    name: "عصيدة الشوفان",
                    description: "حبوب كاملة مفيدة للقلب، ممتازة للطاقة المستدامة",
                    preparation: "اطبخ 1/4 كوب شوفان في كوب ماء/حليب لمدة 10-15 دقيقة. اهرس ناعماً. يمكن إضافة معجون التمر.",
                    benefits: ["البيتا جلوكان", "الألياف", "الحديد", "طاقة مستدامة"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 389 سعرة/100غ، البروتين: 17غ، الألياف: 11غ، الحديد: 4.7ملغ",
                    medicalNotes: "يساعد في تنظيم السكر في الدم. جيد للأطفال النامين."
                },
                {
                    name: "البرغل",
                    description: "حبوب تقليدية شرق أوسطية، قمح مطبوخ مسبقاً ومجروش",
                    preparation: "انقع البرغل الناعم في ماء ساخن لمدة 30 دقيقة. صفي واهرس مع حليب الأم.",
                    benefits: ["حبوب كاملة", "الألياف", "المنغنيز", "طعام تقليدي"],
                    ageRange: "9+ أشهر",
                    nutritionalValue: "الطاقة: 342 سعرة/100غ، البروتين: 12غ، الألياف: 18غ",
                    medicalNotes: "طعام تقليدي في منطقة الشام/الخليج. عالي في العناصر الغذائية والألياف."
                },
                {
                    name: "الدخن",
                    description: "حبوب قديمة مشهورة في المطبخ الشرق أوسطي، خالية من الجلوتين طبيعياً",
                    preparation: "اطبخ 1/4 كوب دخن في كوب ماء لمدة 20 دقيقة. برد واهرس ناعماً.",
                    benefits: ["خالي من الجلوتين", "البروتين", "المغنيسيوم", "مضادات الأكسدة"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 378 سعرة/100غ، البروتين: 11غ، المغنيسيوم: 114ملغ",
                    medicalNotes: "ممتاز للأطفال ذوي الحساسية من القمح. حبوب تقليدية في شبه الجزيرة العربية."
                }
            ]
        },
        vegetables: {
            en: [
                {
                    name: "Sweet Potato",
                    description: "Naturally sweet and nutrient-dense. Rich source of beta-carotene",
                    preparation: "Wash, poke holes, bake at 200°C for 45 mins. Cool, remove skin, mash. Add breast milk if needed.",
                    benefits: ["Vitamin A (769% DV)", "Fiber", "Potassium", "Vitamin C"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 86kcal/100g, Vitamin A: 14187 IU, Potassium: 337mg",
                    medicalNotes: "Excellent first vegetable. Supports eye development and immune system."
                },
                {
                    name: "Butternut Squash",
                    description: "Sweet winter squash, excellent source of vitamins",
                    preparation: "Peel, remove seeds, cube, steam for 15-20 mins until tender. Mash or puree.",
                    benefits: ["Vitamin A", "Vitamin C", "Fiber", "Magnesium"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 45kcal/100g, Vitamin A: 10630 IU, Vitamin C: 21mg",
                    medicalNotes: "Natural sweetness helps acceptance. Good for constipation prevention."
                },
                {
                    name: "Zucchini (Kousa)",
                    description: "Mild-flavored vegetable popular in Middle Eastern cuisine",
                    preparation: "Peel, remove seeds, steam or boil until very soft. Mash with breast milk.",
                    benefits: ["Low Calories", "Potassium", "Folate", "Easy Digestion"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 17kcal/100g, Potassium: 261mg, Folate: 24mcg",
                    medicalNotes: "Very gentle on stomach. Traditional first vegetable in Levant region."
                },
                {
                    name: "Avocado",
                    description: "Nutrient-dense fruit with healthy fats for brain development",
                    preparation: "Cut ripe avocado in half, remove pit, scoop flesh, mash with fork. Serve immediately.",
                    benefits: ["Healthy Fats", "Folate", "Potassium", "DHA Precursors"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 160kcal/100g, Fat: 15g, Folate: 81mcg, Potassium: 485mg",
                    medicalNotes: "Essential for brain development. Contains monounsaturated fats important for growth."
                },
                {
                    name: "Carrots",
                    description: "Sweet root vegetable rich in beta-carotene",
                    preparation: "Peel, slice, steam for 15-20 mins until very soft. Puree smooth.",
                    benefits: ["Beta-carotene", "Vitamin A", "Fiber", "Natural Sweetness"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 41kcal/100g, Vitamin A: 16706 IU, Fiber: 2.8g",
                    medicalNotes: "Excellent for eye health. Natural sweetness encourages acceptance."
                },
                {
                    name: "Green Peas",
                    description: "Protein-rich legume vegetable",
                    preparation: "Steam fresh/frozen peas for 5-7 mins. Puree and strain to remove skins for babies under 8 months.",
                    benefits: ["Plant Protein", "Fiber", "Vitamin K", "Folate"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 81kcal/100g, Protein: 5g, Fiber: 5g, Folate: 65mcg",
                    medicalNotes: "Good protein source for vegetarian families. Support digestive health."
                },
                {
                    name: "Eggplant (Batenjan)",
                    description: "Traditional Middle Eastern vegetable, creamy when cooked",
                    preparation: "Peel, cube, steam for 20-25 mins until very soft. Puree smooth. Can add olive oil.",
                    benefits: ["Antioxidants", "Fiber", "Potassium", "Cultural Familiarity"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 25kcal/100g, Fiber: 3g, Potassium: 229mg",
                    medicalNotes: "Traditional vegetable in Gulf cuisine. Introduces familiar flavors."
                },
                {
                    name: "Pumpkin (Qar'a)",
                    description: "Orange winter squash, naturally sweet and nutritious",
                    preparation: "Remove seeds and skin, cube, steam for 15-20 mins. Mash or puree smooth.",
                    benefits: ["Beta-carotene", "Vitamin A", "Natural Sweetness", "Fiber"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 26kcal/100g, Vitamin A: 8513 IU, Fiber: 1g",
                    medicalNotes: "Excellent source of vitamin A for eye development. Popular in Middle Eastern cuisine."
                },
                {
                    name: "Spinach (Sabanekh)",
                    description: "Dark leafy green rich in iron and folate",
                    preparation: "Wash thoroughly, steam for 3-5 mins until wilted. Puree and strain if needed.",
                    benefits: ["Iron", "Folate", "Vitamin K", "Antioxidants"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 23kcal/100g, Iron: 2.7mg, Folate: 194mcg",
                    medicalNotes: "Important source of iron for growing babies. Should be introduced gradually."
                }
            ],
            ar: [
                {
                    name: "البطاطا الحلوة",
                    description: "حلوة طبيعياً وغنية بالعناصر الغذائية. مصدر غني بالبيتا كاروتين",
                    preparation: "اغسل، اثقب ثقوب، اخبز على 200 درجة لمدة 45 دقيقة. برد، أزل القشر، اهرس. أضف حليب الأم إذا لزم.",
                    benefits: ["فيتامين أ (769% من الاحتياج اليومي)", "الألياف", "البوتاسيوم", "فيتامين ج"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 86 سعرة/100غ، فيتامين أ: 14187 وحدة، البوتاسيوم: 337ملغ",
                    medicalNotes: "خضروات أولى ممتازة. تدعم تطور العينين والجهاز المناعي."
                },
                {
                    name: "قرع الجوز",
                    description: "قرع شتوي حلو، مصدر ممتاز للفيتامينات",
                    preparation: "قشر، أزل البذور، قطع مكعبات، اطبخ بالبخار 15-20 دقيقة حتى ينضج. اهرس.",
                    benefits: ["فيتامين أ", "فيتامين ج", "الألياف", "المغنيسيوم"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 45 سعرة/100غ، فيتامين أ: 10630 وحدة، فيتامين ج: 21ملغ",
                    medicalNotes: "الحلاوة الطبيعية تساعد على القبول. جيد لمنع الإمساك."
                },
                {
                    name: "البازلاء الخضراء",
                    description: "خضروات بقولية غنية بالبروتين",
                    preparation: "اطبخ البازلاء الطازجة/المجمدة بالبخار 5-7 دقائق. اهرس وصفي لإزالة القشور للأطفال دون 8 أشهر.",
                    benefits: ["بروتين نباتي", "الألياف", "فيتامين ك", "حمض الفوليك"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 81 سعرة/100غ، البروتين: 5غ، الألياف: 5غ، الفولات: 65 ميكروغرام",
                    medicalNotes: "مصدر بروتين جيد للعائلات النباتية. يدعم صحة الجهاز الهضمي."
                },
                {
                    name: "الكوسة",
                    description: "خضروات طعمها معتدل مشهورة في المطبخ الشرق أوسطي",
                    preparation: "قشر، أزل البذور، اطبخ بالبخار أو اسلق حتى تصبح طرية جداً. اهرس مع حليب الأم.",
                    benefits: ["قليلة السعرات", "البوتاسيوم", "حمض الفوليك", "سهلة الهضم"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 17 سعرة/100غ، البوتاسيوم: 261ملغ، الفولات: 24 ميكروغرام",
                    medicalNotes: "لطيفة جداً على المعدة. خضروات أولى تقليدية في منطقة بلاد الشام."
                },
                {
                    name: "الجزر",
                    description: "خضروات جذرية حلوة غنية بالبيتا كاروتين",
                    preparation: "قشر، قطع شرائح، اطبخ بالبخار 15-20 دقيقة حتى يصبح طرياً جداً. اهرس ناعماً.",
                    benefits: ["البيتا كاروتين", "فيتامين أ", "الألياف", "حلاوة طبيعية"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 41 سعرة/100غ، فيتامين أ: 16706 وحدة، الألياف: 2.8غ",
                    medicalNotes: "ممتاز لصحة العينين. الحلاوة الطبيعية تشجع على القبول."
                },
                {
                    name: "الباذنجان",
                    description: "خضروات تقليدية شرق أوسطية، كريمية عند الطبخ",
                    preparation: "قشر، قطع مكعبات، اطبخ بالبخار 20-25 دقيقة حتى يصبح طرياً جداً. اهرس ناعماً. يمكن إضافة زيت الزيتون.",
                    benefits: ["مضادات الأكسدة", "الألياف", "البوتاسيوم", "ألفة ثقافية"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 25 سعرة/100غ، الألياف: 3غ، البوتاسيوم: 229ملغ",
                    medicalNotes: "خضروات تقليدية في مطبخ الخليج. يقدم نكهات مألوفة."
                },
                {
                    name: "اليقطين (القرع)",
                    description: "يقطين شتوي برتقالي، حلو طبيعياً ومغذي",
                    preparation: "أزل البذور والقشر، قطع مكعبات، اطبخ بالبخار 15-20 دقيقة. اهرس ناعماً.",
                    benefits: ["البيتا كاروتين", "فيتامين أ", "حلاوة طبيعية", "الألياف"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 26 سعرة/100غ، فيتامين أ: 8513 وحدة، الألياف: 1غ",
                    medicalNotes: "مصدر ممتاز لفيتامين أ لتطوير العينين. مشهور في المطبخ الشرق أوسطي."
                },
                {
                    name: "السبانخ",
                    description: "أوراق خضراء داكنة غنية بالحديد وحمض الفوليك",
                    preparation: "اغسل جيداً، اطبخ بالبخار 3-5 دقائق حتى يذبل. اهرس وصفي إذا لزم.",
                    benefits: ["الحديد", "حمض الفوليك", "فيتامين ك", "مضادات الأكسدة"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 23 سعرة/100غ، الحديد: 2.7ملغ، حمض الفوليك: 194 ميكروغرام",
                    medicalNotes: "مصدر مهم للحديد للأطفال النامين. يجب تقديمه تدريجياً."
                }
            ]
        },
        fruits: {
            en: [
                {
                    name: "Banana",
                    description: "Perfect first fruit - naturally soft and sweet",
                    preparation: "Mash with fork or offer as finger food strips. Can mix with breast milk for thinner consistency.",
                    benefits: ["Potassium", "Vitamin B6", "Natural Sugars", "Easy Digestion"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 89kcal/100g, Potassium: 358mg, Vitamin B6: 0.4mg",
                    medicalNotes: "Ideal first fruit. Helps with constipation and provides quick energy."
                },
                {
                    name: "Apple",
                    description: "Classic first fruit, rich in fiber and vitamins",
                    preparation: "Steam and puree for babies 6-8 months, or grate raw for older babies. Remove skin for easier digestion.",
                    benefits: ["Fiber", "Vitamin C", "Antioxidants", "Pectin"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 52kcal/100g, Fiber: 2.4g, Vitamin C: 4.6mg",
                    medicalNotes: "Good for digestive health. Natural pectin helps with diarrhea."
                },
                {
                    name: "Dates (Soft varieties)",
                    description: "Traditional Middle Eastern fruit, naturally sweet and nutritious",
                    preparation: "Use soft Medjool dates. Remove pit, mash well, mix with breast milk. Start with very small amounts.",
                    benefits: ["Natural Sugars", "Fiber", "Potassium", "Cultural Significance"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 277kcal/100g, Fiber: 6.7g, Potassium: 696mg",
                    medicalNotes: "Traditional weaning food in Gulf region. High in calories - use sparingly."
                },
                {
                    name: "Mango",
                    description: "Tropical fruit rich in vitamins and beta-carotene",
                    preparation: "Choose ripe mango, peel, remove pit, puree smooth. Can mix with yogurt for older babies.",
                    benefits: ["Vitamin A", "Vitamin C", "Beta-carotene", "Fiber"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 60kcal/100g, Vitamin A: 765 IU, Vitamin C: 36mg",
                    medicalNotes: "Excellent for immune system. Watch for allergic reactions."
                },
                {
                    name: "Pear",
                    description: "Gentle fruit, less likely to cause allergies",
                    preparation: "Steam and puree when introducing. Can offer grated raw for finger food.",
                    benefits: ["Fiber", "Vitamin C", "Gentle Digestion", "Low Allergy Risk"],
                    ageRange: "6+ months",
                    nutritionalValue: "Energy: 57kcal/100g, Fiber: 3.1g, Vitamin C: 4.3mg",
                    medicalNotes: "Good alternative for babies with apple sensitivity."
                }
            ],
            ar: [
                {
                    name: "الموز",
                    description: "الفاكهة الأولى المثالية - طرية وحلوة طبيعياً",
                    preparation: "اهرس بالشوكة أو قدم كشرائح طعام أصابع. يمكن مزجه مع حليب الأم لقوام أرق.",
                    benefits: ["البوتاسيوم", "فيتامين ب6", "السكريات الطبيعية", "سهولة الهضم"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 89 سعرة/100غ، البوتاسيوم: 358ملغ، فيتامين ب6: 0.4ملغ",
                    medicalNotes: "فاكهة أولى مثالية. يساعد في علاج الإمساك ويوفر طاقة سريعة."
                },
                {
                    name: "التفاح",
                    description: "فاكهة أولى كلاسيكية، غنية بالألياف والفيتامينات",
                    preparation: "اطبخ بالبخار واهرس للأطفال 6-8 أشهر، أو ابشر نيئاً للأطفال الأكبر. أزل القشر لسهولة الهضم.",
                    benefits: ["الألياف", "فيتامين ج", "مضادات الأكسدة", "البكتين"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 52 سعرة/100غ، الألياف: 2.4غ، فيتامين ج: 4.6ملغ",
                    medicalNotes: "جيد لصحة الجهاز الهضمي. البكتين الطبيعي يساعد في علاج الإسهال."
                },
                {
                    name: "التمر (الأنواع الطرية)",
                    description: "فاكهة تقليدية شرق أوسطية، حلوة طبيعياً ومغذية",
                    preparation: "استخدم تمر المجدول الطري. أزل النواة، اهرس جيداً، امزج مع حليب الأم. ابدأ بكميات صغيرة جداً.",
                    benefits: ["السكريات الطبيعية", "الألياف", "البوتاسيوم", "الأهمية الثقافية"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 277 سعرة/100غ، الألياف: 6.7غ، البوتاسيوم: 696ملغ",
                    medicalNotes: "طعام فطام تقليدي في منطقة الخليج. عالي السعرات - استخدم باعتدال."
                },
                {
                    name: "المانجو",
                    description: "فاكهة استوائية غنية بالفيتامينات والبيتا كاروتين",
                    preparation: "اختر مانجو ناضجة، قشر، أزل النواة، اهرس ناعماً. يمكن مزجه مع الزبادي للأطفال الأكبر.",
                    benefits: ["فيتامين أ", "فيتامين ج", "البيتا كاروتين", "الألياف"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 60 سعرة/100غ، فيتامين أ: 765 وحدة، فيتامين ج: 36ملغ",
                    medicalNotes: "ممتاز للجهاز المناعي. راقب ردود الفعل التحسسية."
                },
                {
                    name: "الإجاص",
                    description: "فاكهة لطيفة، أقل عرضة للتسبب في الحساسية",
                    preparation: "اطبخ بالبخار واهرس عند التقديم. يمكن تقديمه مبشوراً نيئاً كطعام أصابع.",
                    benefits: ["الألياف", "فيتامين ج", "هضم لطيف", "خطر حساسية منخفض"],
                    ageRange: "6+ أشهر",
                    nutritionalValue: "الطاقة: 57 سعرة/100غ، الألياف: 3.1غ، فيتامين ج: 4.3ملغ",
                    medicalNotes: "بديل جيد للأطفال ذوي الحساسية من التفاح."
                }
            ]
        },
        proteins: {
            en: [
                {
                    name: "Chicken",
                    description: "Lean protein for growing babies",
                    preparation: "Cook thoroughly, puree or shred finely. Remove all bones and skin.",
                    benefits: ["Complete Protein", "Iron", "B Vitamins", "Zinc"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 165kcal/100g, Protein: 31g, Iron: 1.3mg",
                    medicalNotes: "Excellent first meat for babies. Ensure thorough cooking to prevent foodborne illness."
                },
                {
                    name: "Lentils (Adas)",
                    description: "Plant-based protein powerhouse, staple in Middle Eastern cuisine",
                    preparation: "Cook red lentils until very soft (15-20 mins), puree smooth. Can add vegetables.",
                    benefits: ["Plant Protein", "Iron", "Fiber", "Folate"],
                    ageRange: "7+ months",
                    nutritionalValue: "Energy: 116kcal/100g, Protein: 9g, Iron: 3.3mg, Fiber: 8g",
                    medicalNotes: "Traditional first protein in Arab cuisine. Red lentils are easiest to digest."
                },
                {
                    name: "Fish (Salmon/Tuna)",
                    description: "Omega-3 rich protein for brain development",
                    preparation: "Steam or bake, remove all bones carefully, flake finely or puree.",
                    benefits: ["Omega-3 DHA", "High-quality Protein", "Vitamin D", "Brain Development"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 142kcal/100g, Protein: 25g, Omega-3: 1.8g",
                    medicalNotes: "Essential for brain and eye development. Ensure no bones remain."
                },
                {
                    name: "Lamb (Kharouf)",
                    description: "Traditional Middle Eastern meat, rich in iron and protein",
                    preparation: "Choose lean cuts, cook thoroughly, puree or mince very finely.",
                    benefits: ["High Iron", "Complete Protein", "Vitamin B12", "Zinc"],
                    ageRange: "9+ months",
                    nutritionalValue: "Energy: 294kcal/100g, Protein: 25g, Iron: 2.6mg",
                    medicalNotes: "Traditional protein in Gulf region. Higher iron content than other meats."
                },
                {
                    name: "Chickpeas (Hummus)",
                    description: "Versatile legume, foundation of traditional hummus",
                    preparation: "Cook until very soft (1-2 hours), remove skins, puree smooth with cooking water.",
                    benefits: ["Plant Protein", "Fiber", "Folate", "Magnesium"],
                    ageRange: "9+ months",
                    nutritionalValue: "Energy: 164kcal/100g, Protein: 8g, Fiber: 8g",
                    medicalNotes: "Traditional Middle Eastern protein. Introduce gradually to avoid gas."
                }
            ],
            ar: [
                {
                    name: "الدجاج",
                    description: "بروتين خالي من الدهون للأطفال النامين",
                    preparation: "اطبخ جيداً، اهرس أو قطع ناعماً. أزل جميع العظام والجلد.",
                    benefits: ["بروتين كامل", "الحديد", "فيتامينات ب", "الزنك"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 165 سعرة/100غ، البروتين: 31غ، الحديد: 1.3ملغ",
                    medicalNotes: "لحم أول ممتاز للأطفال. تأكد من الطبخ الجيد لمنع الأمراض الغذائية."
                },
                {
                    name: "العدس",
                    description: "قوة بروتين نباتي، أساسي في المطبخ الشرق أوسطي",
                    preparation: "اطبخ العدس الأحمر حتى يطرى جداً (15-20 دقيقة)، اهرس ناعماً. يمكن إضافة خضروات.",
                    benefits: ["بروتين نباتي", "الحديد", "الألياف", "حمض الفوليك"],
                    ageRange: "7+ أشهر",
                    nutritionalValue: "الطاقة: 116 سعرة/100غ، البروتين: 9غ، الحديد: 3.3ملغ، الألياف: 8غ",
                    medicalNotes: "بروتين أول تقليدي في المطبخ العربي. العدس الأحمر أسهل في الهضم."
                },
                {
                    name: "السمك (سلمون/تونة)",
                    description: "بروتين غني بأوميغا-3 لتطوير الدماغ",
                    preparation: "اطبخ بالبخار أو اخبز، أزل جميع العظام بعناية، فتت ناعماً أو اهرس.",
                    benefits: ["أوميغا-3 DHA", "بروتين عالي الجودة", "فيتامين د", "تطوير الدماغ"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 142 سعرة/100غ، البروتين: 25غ، أوميغا-3: 1.8غ",
                    medicalNotes: "ضروري لتطوير الدماغ والعينين. تأكد من عدم وجود عظام."
                },
                {
                    name: "الخروف",
                    description: "لحم تقليدي شرق أوسطي، غني بالحديد والبروتين",
                    preparation: "اختر قطع خالية من الدهون، اطبخ جيداً، اهرس أو افرم ناعماً جداً.",
                    benefits: ["حديد عالي", "بروتين كامل", "فيتامين ب7١٢", "الزنك"],
                    ageRange: "9+ أشهر",
                    nutritionalValue: "الطاقة: 294 سعرة/100غ، البروتين: 25غ، الحديد: 2.6ملغ",
                    medicalNotes: "بروتين تقليدي في منطقة الخليج. محتوى حديد أعلى من اللحوم الأخرى."
                },
                {
                    name: "الحمص",
                    description: "بقوليات متعددة الاستعمالات، أساس الحمص التقليدي",
                    preparation: "اطبخ حتى يطرى جداً (1-2 ساعة)، أزل القشور، اهرس ناعماً مع ماء الطبخ.",
                    benefits: ["بروتين نباتي", "الألياف", "حمض الفوليك", "المغنيسيوم"],
                    ageRange: "9+ أشهر",
                    nutritionalValue: "الطاقة: 164 سعرة/100غ، البروتين: 8غ، الألياف: 8غ",
                    medicalNotes: "بروتين تقليدي شرق أوسطي. قدم تدريجياً لتجنب الغازات."
                }
            ]
        },
        dairy: {
            en: [
                {
                    name: "Plain Yogurt",
                    description: "Probiotic-rich dairy introduction",
                    preparation: "Serve plain, mix with fruit puree if desired. Ensure no added sugars.",
                    benefits: ["Probiotics", "Protein", "Calcium", "Digestive Health"],
                    ageRange: "8+ months",
                    nutritionalValue: "Energy: 59kcal/100g, Protein: 10g, Calcium: 110mg",
                    medicalNotes: "Excellent source of beneficial bacteria for gut health. Choose full-fat varieties."
                },
                {
                    name: "Soft Cheese (Jibneh)",
                    description: "Mild, soft cheese suitable for babies",
                    preparation: "Choose low-sodium varieties, offer in small cubes or mashed.",
                    benefits: ["Calcium", "Protein", "Vitamin A", "Phosphorus"],
                    ageRange: "9+ months",
                    nutritionalValue: "Energy: 113kcal/100g, Protein: 14g, Calcium: 242mg",
                    medicalNotes: "Traditional Middle Eastern soft cheese. Ensure pasteurized and low sodium."
                },
                {
                    name: "Labneh (Strained Yogurt)",
                    description: "Traditional Middle Eastern strained yogurt, thick and creamy",
                    preparation: "Offer plain, can be thinned with breast milk if too thick.",
                    benefits: ["High Protein", "Probiotics", "Calcium", "Traditional Food"],
                    ageRange: "10+ months",
                    nutritionalValue: "Energy: 85kcal/100g, Protein: 12g, Calcium: 150mg",
                    medicalNotes: "Traditional probiotic food in Levant region. Higher protein than regular yogurt."
                }
            ],
            ar: [
                {
                    name: "الزبادي العادي",
                    description: "مقدمة ألبان غنية بالبروبيوتيك",
                    preparation: "قدم عادياً، امزج مع عجينة الفاكهة إذا رغبت. تأكد من عدم وجود سكر مضاف.",
                    benefits: ["البروبيوتيك", "البروتين", "الكالسيوم", "صحة الهضم"],
                    ageRange: "8+ أشهر",
                    nutritionalValue: "الطاقة: 59 سعرة/100غ، البروتين: 10غ، الكالسيوم: 110ملغ",
                    medicalNotes: "مصدر ممتاز للبكتيريا المفيدة لصحة الأمعاء. اختر الأنواع كاملة الدسم."
                },
                {
                    name: "الجبن الطري",
                    description: "جبن طري معتدل مناسب للأطفال",
                    preparation: "اختر أنواع قليلة الصوديوم، قدم في مكعبات صغيرة أو مهروس.",
                    benefits: ["الكالسيوم", "البروتين", "فيتامين أ", "الفوسفور"],
                    ageRange: "9+ أشهر",
                    nutritionalValue: "الطاقة: 113 سعرة/100غ، البروتين: 14غ، الكالسيوم: 242ملغ",
                    medicalNotes: "جبن طري تقليدي شرق أوسطي. تأكد من أنه مبستر وقليل الصوديوم."
                },
                {
                    name: "اللبنة",
                    description: "زبادي مصفى تقليدي شرق أوسطي، كثيف وكريمي",
                    preparation: "قدم عادياً، يمكن تخفيفه بحليب الأم إذا كان كثيفاً جداً.",
                    benefits: ["بروتين عالي", "البروبيوتيك", "الكالسيوم", "طعام تقليدي"],
                    ageRange: "10+ أشهر",
                    nutritionalValue: "الطاقة: 85 سعرة/100غ، البروتين: 12غ، الكالسيوم: 150ملغ",
                    medicalNotes: "طعام تقليدي بروبيوتيك في منطقة بلاد الشام. بروتين أعلى من الزبادي العادي."
                }
            ]
        }
    };
}

// Food Category Display
function showFoodCategory(category) {
    const foodContent = document.getElementById('food-content');
    if (!foodContent) return;

    const foods = foodDatabase[category]?.[currentLanguage] || [];
    
    foodContent.innerHTML = `
        <div class="food-grid">
            ${foods.map(food => `
                    <div class="food-item">
                        <h4>${food.name}</h4>
                        <p class="food-description">${food.description}</p>
                        ${food.nutritionalValue ? `<div class="nutritional-value">
                            <h5>${currentLanguage === 'ar' ? 'القيم الغذائية:' : 'Nutritional Value:'}</h5>
                            <p>${food.nutritionalValue}</p>
                        </div>` : ''}
                        <div class="food-preparation">
                            <h5>${currentLanguage === 'ar' ? 'طريقة التحضير:' : 'Preparation:'}</h5>
                            <p>${food.preparation}</p>
                        </div>
                        <div class="food-benefits">
                            <h5>${currentLanguage === 'ar' ? 'الفوائد:' : 'Benefits:'}</h5>
                            <div class="benefit-tags">
                                ${food.benefits.map(benefit => `<span class="benefit-tag">${benefit}</span>`).join('')}
                            </div>
                        </div>
                        <div class="age-range">
                            <strong>${currentLanguage === 'ar' ? 'العمر المناسب:' : 'Suitable Age:'} ${food.ageRange}</strong>
                        </div>
                        ${food.medicalNotes ? `<div class="medical-notes">
                            <h5>${currentLanguage === 'ar' ? 'ملاحظات طبية:' : 'Medical Notes:'}</h5>
                            <p><em>${food.medicalNotes}</em></p>
                        </div>` : ''}
                    </div>
            `).join('')}
        </div>
    `;

    updateActiveTab(document.querySelector(`[onclick*="${category}"]`));
}

function updateActiveTab(activeTab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    if (activeTab) activeTab.classList.add('active');
}

// Nutrition Calculator
function handleNutritionCalculation(e) {
    e.preventDefault();
    
    const ageMonths = parseInt(document.getElementById('ageMonths').value);
    const weight = parseFloat(document.getElementById('babyWeight').value);
    const feedingType = document.getElementById('feedingType').value;
    
    if (!ageMonths || !weight) {
        alert(currentLanguage === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields');
        return;
    }
    
    if (ageMonths < 6 || ageMonths > 24) {
        alert(currentLanguage === 'ar' ? 'العمر يجب أن يكون بين 6-24 شهر' : 'Age must be between 6-24 months');
        return;
    }
    
    const recommendations = generateRecommendations(ageMonths, weight, feedingType);
    displayRecommendations(recommendations);
}

function generateRecommendations(ageMonths, weight, feedingType) {
    let mealFrequency, portionSize, suggestedFoods;
    
    if (ageMonths <= 8) {
        mealFrequency = currentLanguage === 'ar' ? '2-3 وجبات يومياً' : '2-3 meals per day';
        portionSize = currentLanguage === 'ar' ? '2-3 ملاعق طعام' : '2-3 tablespoons';
        suggestedFoods = currentLanguage === 'ar' ? 
            'حبوب الأرز، البطاطا الحلوة، الموز، التفاح المطبوخ' :
            'Rice cereal, sweet potato, banana, cooked apple';
    } else if (ageMonths <= 11) {
        mealFrequency = currentLanguage === 'ar' ? '3 وجبات + 1-2 وجبة خفيفة' : '3 meals + 1-2 snacks';
        portionSize = currentLanguage === 'ar' ? '1/4 إلى 1/2 كوب' : '1/4 to 1/2 cup';
        suggestedFoods = currentLanguage === 'ar' ? 
            'اللحوم المطبوخة، الخضروات المهروسة، الفواكه، البيض' :
            'Cooked meats, mashed vegetables, fruits, eggs';
    } else {
        mealFrequency = currentLanguage === 'ar' ? '3 وجبات + 2 وجبة خفيفة' : '3 meals + 2 snacks';
        portionSize = currentLanguage === 'ar' ? '1/2 إلى 3/4 كوب' : '1/2 to 3/4 cup';
        suggestedFoods = currentLanguage === 'ar' ? 
            'طعام العائلة المقطع، منتجات الألبان، أطعمة الأصابع' :
            'Chopped family foods, dairy products, finger foods';
    }

    return {
        mealFrequency,
        portionSize,
        suggestedFoods,
        ageMonths,
        weight,
        feedingType
    };
}

function displayRecommendations(recommendations) {
    const recommendationContent = document.getElementById('recommendationContent');
    const recommendationsDiv = document.getElementById('recommendations');
    
    if (!recommendationContent || !recommendationsDiv) return;

    recommendationContent.innerHTML = `
        <div class="recommendation-card">
            <h4>${currentLanguage === 'ar' ? 'تكرار الوجبات' : 'Meal Frequency'}</h4>
            <p>${recommendations.mealFrequency}</p>
        </div>
        <div class="recommendation-card">
            <h4>${currentLanguage === 'ar' ? 'حجم الحصة' : 'Portion Size'}</h4>
            <p>${recommendations.portionSize}</p>
        </div>
        <div class="recommendation-card">
            <h4>${currentLanguage === 'ar' ? 'الأطعمة المقترحة' : 'Suggested Foods'}</h4>
            <p>${recommendations.suggestedFoods}</p>
        </div>
        <div class="recommendation-warning">
            <p><strong>${currentLanguage === 'ar' ? 'تذكير مهم:' : 'Important Reminder:'}</strong> 
            ${currentLanguage === 'ar' ? 
                'استشر طبيب الأطفال قبل إدخال أطعمة جديدة' : 
                'Consult your pediatrician before introducing new foods'}</p>
        </div>
    `;

    recommendationsDiv.classList.remove('hidden');
    recommendationsDiv.scrollIntoView({ behavior: 'smooth' });
}











