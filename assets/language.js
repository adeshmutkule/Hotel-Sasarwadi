(() => {
  const mrToEn = {
    'पाटलांची सासरवाडी': 'Patlanchi Sasarwadi',
    'सासरवाडी': 'Sasarwadi',
    'मुख्यपृष्ठ': 'Home',
    'आमच्याबद्दल': 'About Us',
    'मेनू': 'Menu',
    'आमच्या शाखा': 'Our Branches',
    'फोटो गॅलरी': 'Photo Gallery',
    'संपर्क व अभिप्राय': 'Contact & Feedback',
    'मुख्यपृष्ठ | Hotel Sasarwadi': 'Home | Hotel Sasarwadi',
    'आमच्याबद्दल | Hotel Sasarwadi': 'About Us | Hotel Sasarwadi',
    'मेनू | Hotel Sasarwadi': 'Menu | Hotel Sasarwadi',
    'आमच्या शाखा | Hotel Sasarwadi': 'Our Branches | Hotel Sasarwadi',
    'फोटो गॅलरी | Hotel Sasarwadi': 'Photo Gallery | Hotel Sasarwadi',
    'संपर्क व अभिप्राय | Hotel Sasarwadi': 'Contact & Feedback | Hotel Sasarwadi',
    'महाराष्ट्राच्या खानावळ संस्कृतीचा स्वाद | Hotel Sasarwadi Mutton Khanaval': 'Experience the flavours of Maharashtra | Hotel Sasarwadi Mutton Khanaval',
    'गावरान जेवण आणि महाराष्ट्राची खाद्यपरंपरा | Hotel Sasarwadi Mutton Khanaval': 'Rustic cuisine and Maharashtra food traditions | Hotel Sasarwadi Mutton Khanaval',
    'पारंपरिक पदार्थांची नमुना मेनू सूची | Hotel Sasarwadi Mutton Khanaval': 'A sample menu of traditional dishes | Hotel Sasarwadi Mutton Khanaval',
    'पुणे आणि PCMC मधील Hotel Sasarwadi च्या पाच शाखा, पत्ते आणि संपर्क.': 'Find five Hotel Sasarwadi locations, addresses and contact details in Pune and PCMC.',
    'खऱ्या खाद्य छायाचित्रांची गॅलरी | Hotel Sasarwadi Mutton Khanaval': 'A gallery of food photographs | Hotel Sasarwadi Mutton Khanaval',
    'शाखा निवडा, संपर्क साधा आणि अनुभव लिहा | Hotel Sasarwadi Mutton Khanaval': 'Choose a branch, get in touch and share your experience | Hotel Sasarwadi Mutton Khanaval',
    'अस्सल महाराष्ट्रीयन चव • Mutton Khanaval • 5 Branches': 'Authentic Maharashtrian flavours • Mutton Khanaval • 5 branches',
    'आमच्या ५ शाखा': 'Our 5 Branches',
    'तुमच्या जवळची शाखा': 'A Branch Near You',
    'तुमच्या जवळची सासरवाडी शाखा निवडा': 'Choose your nearest Sasarwadi branch',
    'गावरान चव': 'Rustic Maharashtrian Flavours',
    'महाराष्ट्रीयन खानावळ': 'Maharashtrian Cuisine',
    'पाच शाखा': 'Five Branches',
    'ग्राहक अभिप्राय': 'Customer Feedback',
    'शाखा आणि संपर्क': 'Branches & Contact',
    'शाखेचा संपर्क तपशील': 'Branch contact details',
    'शाखा निवडा आणि फोन, पत्ता, दिशा किंवा WhatsApp वर संपर्क साधा.': 'Choose a branch to call, view its address and directions, or contact it on WhatsApp.',
    'तपशील पहा': 'View details',
    'शाखेची माहिती पाहण्यासाठी View दाबा; फोन, पत्ता किंवा WhatsApp वर संपर्क साधा.': 'Select View to see branch details; call, get directions, or contact the branch on WhatsApp.',
    'फोन, पत्ता आणि WhatsApp संपर्कासाठी शाखेचे तपशील पाहा.': 'View branch details for the phone number, address and WhatsApp contact.',
    'मालक:': 'Owner:',
    'फोन:': 'Phone:',
    'ठिकाण': 'Location',
    'ग्राहकांचे खरे अभिप्राय': 'Genuine Customer Reviews',
    'Google Maps वर प्रत्येक शाखेचे प्रत्यक्ष reviews वाचा किंवा तुमचा अनुभव पोस्ट करा.': 'Read genuine reviews for each branch on Google Maps or share your experience.',
    'तुमच्या भेटीचे नियोजन': 'Plan Your Visit',
    'शाखेची माहिती, खाद्यपदार्थ आणि अभिप्राय एका ठिकाणी.': 'Branch details, menu and feedback in one place.',
    'सासरवाडीची ओळख': 'Discover Sasarwadi',
    'मेनू, खाद्यसंस्कृती आणि ग्राहकांचे खरे अभिप्राय एका ठिकाणी.': 'Explore the menu, food culture and genuine customer reviews in one place.',
    'हे फक्त नमुना reviews आहेत; वास्तविक ग्राहकांचे अभिप्राय नाहीत.': 'These are sample reviews only, not feedback from actual customers.',
    '“मसाल्यांची चव छान आणि जेवण मनापासून आवडले.”': '“The spices tasted great, and I really enjoyed the meal.”',
    '“भाकरी आणि रस्सा यांची जोडी चविष्ट वाटली.”': '“The bhakri and curry made a delicious combination.”',
    '“कुटुंबासोबत छान जेवणाचा अनुभव मिळाला.”': '“We had a lovely meal with the family.”',
    'रेटिंग: ५ पैकी ५': 'Rating: 5 out of 5',
    'रेटिंग: ५ पैकी ४': 'Rating: 4 out of 5',
    'पारंपरिक महाराष्ट्रीयन पदार्थांची नमुना मेनू सूची पाहा.': 'Browse a sample menu of traditional Maharashtrian dishes.',
    'खाद्यसंस्कृती': 'Food Culture',
    'महाराष्ट्राच्या खानावळ संस्कृतीबद्दल आणि पदार्थांबद्दल अधिक वाचा.': "Learn about Maharashtra's khanaval culture and dishes.",
    'मातीशी जोडलेली चव': 'Flavours Rooted in Tradition',
    'गावरान जेवण आणि महाराष्ट्राची खाद्यपरंपरा': 'Rustic Cuisine and Maharashtra Food Traditions',
    'चवींची मेजवानी': 'A Feast of Flavours',
    'पारंपरिक पदार्थांची नमुना मेनू सूची': 'A Sample Menu of Traditional Dishes',
    'संदर्भ छायाचित्रे • प्रत्यक्ष मेनू व सुविधा अद्याप पडताळलेल्या नाहीत.': 'Reference photos • The actual menu and facilities have not yet been verified.',
    'नेहमी विचारले जाणारे प्रश्न': 'Frequently Asked Questions',
    'अभिप्राय लिहा': 'Write Feedback',
    'खाद्यसंस्कृती आणि अनुभव': 'Food Culture & Experience',
    'खाद्यपदार्थ संदर्भ': 'Explore the Dishes',
    'महाराष्ट्रीयन आणि भारतीय खाद्यपदार्थांची माहिती.': 'Explore Maharashtrian and Indian dishes.',
    'पदार्थांची ओळख': 'Discover the Dishes',
    'चव पाहा, अनुभव निवडा': 'Explore the Flavours',
    'खऱ्या खाद्य छायाचित्रांची गॅलरी': 'Food Photo Gallery',
    'फोटो मोठा करून पाहा': 'Tap a photo to enlarge',
    'छायाचित्रांवर क्लिक करा. सर्व फोटो संदर्भासाठी आहेत.': 'Tap a photo to enlarge. Images are for reference.',
    'पदार्थ शोधा': 'Search Dishes',
    'पदार्थाचे नाव शोधा': 'Search by dish name',
    'पदार्थानुसार मेनू फिल्टर करा': 'Filter menu by category',
    'सर्व पदार्थ': 'All Dishes',
    'थाळी': 'Thalis',
    'मटण': 'Mutton',
    'चिकन': 'Chicken',
    'अंडी': 'Egg',
    'शाकाहारी': 'Vegetarian',
    'शाकाहारी पर्याय': 'Vegetarian Options',
    'पिठलं भाकरी': 'Pithla & Bhakri',
    'वरण भात': 'Varan Bhat',
    'भाजी भाकरी': 'Seasonal Bhaji & Bhakri',
    'शाकाहारी थाळी': 'Vegetarian Thali',
    'पनीर': 'Paneer',
    'पनीर बटर मसाला': 'Paneer Butter Masala',
    'कढई पनीर': 'Kadai Paneer',
    'पालक पनीर': 'Palak Paneer',
    'पनीर टिक्का मसाला': 'Paneer Tikka Masala',
    'अधिक माहिती': 'More information',
    'बेसनाचे पिठलं आणि भाकरी यांची पारंपरिक महाराष्ट्रीयन जोडी.': 'A traditional Maharashtrian pairing of pithla and bhakri.',
    'वरण आणि भात यांचा साधा, पारंपरिक मेळ.': 'A simple, traditional combination of varan and rice.',
    'हंगामी भाजी आणि भाकरीची जोडी; उपलब्धता शाखेकडून तपासा.': 'Seasonal vegetable curry with bhakri; check availability with the branch.',
    'विविध शाकाहारी पदार्थांची थाळी; घटकांची माहिती शाखेकडून विचारा.': 'A platter of vegetarian dishes; ask the branch about its ingredients.',
    'मऊ पनीरचे तुकडे आणि क्रीमी मसाला ग्रेव्ही.': 'Soft paneer pieces in a creamy masala gravy.',
    'पनीर आणि भाज्यांचा कढई मसाल्यातील पदार्थ.': 'Paneer and vegetables cooked in kadai spices.',
    'पालकाच्या ग्रेव्हीसोबत पनीरचे तुकडे.': 'Paneer pieces served with spinach gravy.',
    'मसालेदार ग्रेव्हीसोबत पनीर टिक्क्याची चव.': 'Paneer tikka served with a spiced gravy.',
    'मेनूमधील नमुना शाकाहारी पदार्थ पाहा; उपलब्धता शाखेकडून तपासा.': 'Browse sample vegetarian dishes; confirm availability with the branch.',
    'Veg menu पाहा': 'View vegetarian menu',
    'रस्सा': 'Curry',
    'तुमच्या शोधानुसार पदार्थ सापडला नाही.': 'No dishes match your search.',
    'नमुना मेनू • अंतिम उपलब्धता व दर शाखेकडून तपासा.': 'Sample menu • Confirm availability and prices with the branch.',
    'मटण थाळी': 'Mutton Thali',
    'अंडा थाळी': 'Egg Thali',
    'मटण पोळी': 'Mutton & Chapati',
    'मटण भाकरी': 'Mutton & Bhakri',
    'मटण भात': 'Mutton & Rice',
    'मटण मसाला': 'Mutton Masala',
    'मटण रोगन जोश': 'Mutton Rogan Josh',
    'गावरान मटण': 'Rustic Mutton Curry',
    'चिकन मसाला': 'Chicken Masala',
    'स्पेशल थाळी': 'Special Thali',
    'खिमा': 'Keema',
    'झणझणीत रस्सा': 'Spicy Curry',
    'रस्सा, मटण आणि भाकरीचा पारंपरिक संगम.': 'A traditional combination of curry, mutton and bhakri.',
    'मसाल्यांच्या सुगंधाने भरलेला रस्सा.': 'A rich curry infused with aromatic spices.',
    'भाकरीसोबत रस्स्याचा आनंद.': 'Enjoy a flavourful curry with bhakri.',
    'कांदा आणि मसाल्यांची खमंग चव.': 'The savoury taste of onion and spices.',
    'सुगंधी मसाल्यांचा समृद्ध रस्सा.': 'A rich curry with fragrant spices.',
    'पारंपरिक जेवणाची जोडी.': 'A classic pairing for a traditional meal.',
    'मसालेदार चिकनचा पर्याय.': 'A spicy chicken option.',
    'अंड्याच्या रस्स्यासोबत जेवण.': 'A meal served with egg curry.',
    'भात आणि रस्स्याचा संगम.': 'A satisfying combination of rice and curry.',
    'विविध पदार्थांची थाळी.': 'A platter featuring a variety of dishes.',
    'बारीक मटण आणि मसाले.': 'Minced mutton cooked with spices.',
    'तिखट चवीची आवड असणाऱ्यांसाठी.': 'For those who enjoy a spicy curry.',
    'खानावळ परंपरा': 'Khanaval Tradition',
    'महाराष्ट्रातील खानावळीत साध्या, पोटभर जेवणाला विशेष स्थान आहे.': 'Traditional eateries in Maharashtra are known for simple, satisfying meals.',
    'मसाल्यांची ओळख': 'A Guide to the Spices',
    'लसूण, कांदा, मिरची आणि भाजलेल्या मसाल्यांच्या मिश्रणातून विविध चवी तयार होतात.': 'Garlic, onion, chilli and roasted spices come together to create distinctive flavours.',
    'भाकरी आणि रस्सा': 'Bhakri & Curry',
    'ज्वारीची भाकरी आणि रस्सा ही ग्रामीण खाद्यसंस्कृतीची परिचित जोडी.': 'Jowar bhakri and curry are a familiar pairing in rural food culture.',
    'कुटुंबासोबत जेवण': 'Dining with Family',
    'भेटीपूर्वी आसन व्यवस्था आणि उपलब्धता संबंधित शाखेकडून जाणून घ्या.': 'Check seating and availability with the branch before your visit.',
    'चवीची निवड': 'Choose Your Flavour',
    'तिखटपणा आणि पदार्थांचे घटक ऑर्डर करण्यापूर्वी विचारा.': 'Ask about spice levels and ingredients before ordering.',
    'ग्राहकांचा आवाज': 'Customer Feedback',
    'चव, सेवा आणि स्वच्छतेबद्दल तुमचा प्रत्यक्ष अनुभव शेअर करा.': 'Share your experience of the food, service and cleanliness.',
    'मेनू आणि किंमत कशी समजेल?': 'How can I check the menu and prices?',
    'अंतिम मेनू आणि दर संबंधित शाखेकडून निश्चित करा.': 'Please confirm the current menu and prices with the branch.',
    'शाखेचा पत्ता कुठे मिळेल?': 'Where can I find a branch address?',
    'शाखा पेजवर अधिकृत माहिती उपलब्ध झाल्यावर दिसेल.': 'The branch page shows available location information.',
    'अभिप्राय कसा पाठवायचा?': 'How can I share feedback?',
    'ईमेल पडताळणी करून शाखा आणि स्टार रेटिंग निवडा.': 'Choose a branch and star rating, then verify your email.',
    'अॅलर्जी असल्यास काय करावे?': 'What should I do if I have an allergy?',
    'पदार्थातील घटक आणि स्वयंपाकाची पद्धत शाखेकडून तपासा.': 'Check ingredients and preparation methods with the branch.',
    'टेबल आरक्षण करता येईल का?': 'Can I reserve a table?',
    'शाखेकडून उपलब्धता निश्चित करा. संदेश म्हणजे आरक्षण नाही.': 'Confirm availability with the branch. A message is not a reservation.',
    'फोटो हॉटेलचे आहेत का?': 'Are these photos from the restaurant?',
    'हे सार्वजनिक खाद्य संदर्भ फोटो आहेत; प्रत्यक्ष शाखांचे नाहीत.': 'These are public food reference photos, not photos of the actual branches.',
    'चवीचा अनुभव शेअर करा': 'Share Your Experience',
    'तुमचा प्रामाणिक अभिप्राय आम्हाला द्या.': 'We welcome your honest feedback.',
    'तुमचे मत महत्त्वाचे': 'Your Feedback Matters',
    'तुमचा अनुभव इतरांना योग्य शाखा निवडायला मदत करू शकतो.': 'Your experience can help others choose the right branch.',
    'अभिप्राय देण्यासाठी फक्त तीन सोप्या पायऱ्या:': 'Three simple steps to share feedback:',
    'शाखा आणि रेटिंग निवडा': 'Choose a branch and rating',
    'तुमचा अनुभव लिहा': 'Write about your experience',
    'कॉपी करून Google Maps वर स्वतः पोस्ट करा': 'Copy it and post it yourself on Google Maps',
    'तुमच्या संमतीशिवाय काहीही पोस्ट होत नाही.': 'Nothing is posted without your consent.',
    'अधिक जाणून घ्या': 'Explore More',
    'खाद्यसंस्कृती, पदार्थ आणि वारंवार विचारलेले प्रश्न': 'Food culture, dishes and frequently asked questions',
    'मेनू, परंपरा आणि भेटीपूर्वीचे उपयुक्त प्रश्न जाणून घ्या.': 'Explore the menu, traditions and useful questions before visiting.',
    'जवळची शाखा निवडा': 'CHOOSE A NEARBY BRANCH',
    'शाखा निवडा, संपर्क साधा आणि अनुभव लिहा': 'Choose a branch, get in touch and share your experience',
    'तुमचा अभिप्राय': 'Your Feedback',
    'तुमचा प्रामाणिक अनुभव शेअर करा. Google Maps मध्ये स्वतः review पोस्ट करा. सर्व ratings स्वागतार्ह आहेत.': 'Share your honest experience. Post your review on Google Maps yourself. All ratings are welcome.',
    'नाव': 'Name',
    'शाखा': 'Branch',
    'अभिप्राय': 'Feedback',
    'ग्राहकांचे अभिप्राय': 'Customer Reviews',
    'ग्राहकांचे खरे अभिप्राय': 'Real Customer Reviews',
    'Google Maps वर प्रत्येक शाखेचे प्रत्यक्ष reviews वाचा किंवा तुमचा अनुभव पोस्ट करा.': 'Read genuine reviews for each branch on Google Maps or post your own experience.',
    'Google Mapsवरील खरे customer reviews वाचा आणि पोस्ट करा.': 'Read and post genuine customer reviews on Google Maps.',
    'Google reviews वाचा': 'Read Google reviews',
    'मेनू पाहा': 'View Menu',
    'शाखा शोधा': 'Find a Branch',
    'पहा': 'View',
    'शाखा निवडा': 'Choose a Branch',
    'कृपया शाखेकडून वेळ निश्चित करा': 'Please confirm opening hours with the branch',
    'दर शाखेकडून निश्चित करा': 'Please confirm the price with the branch',
    'कृपया star rating निवडा.': 'Please choose a star rating.',
    'कृपया feedback लिहा.': 'Please enter your feedback.',
    'Feedback copied. Google Maps मध्ये 1 stars निवडा आणि feedback paste करून Post करा.': 'Feedback copied. Select 1 star on Google Maps, paste your feedback and post it.',
    'Feedback copied. Google Maps मध्ये 2 stars निवडा आणि feedback paste करून Post करा.': 'Feedback copied. Select 2 stars on Google Maps, paste your feedback and post it.',
    'Feedback copied. Google Maps मध्ये 3 stars निवडा आणि feedback paste करून Post करा.': 'Feedback copied. Select 3 stars on Google Maps, paste your feedback and post it.',
    'Feedback copied. Google Maps मध्ये 4 stars निवडा आणि feedback paste करून Post करा.': 'Feedback copied. Select 4 stars on Google Maps, paste your feedback and post it.',
    'Feedback copied. Google Maps मध्ये 5 stars निवडा आणि feedback paste करून Post करा.': 'Feedback copied. Select 5 stars on Google Maps, paste your feedback and post it.',
    'Feedback manually copy करा आणि Google Maps मध्ये पोस्ट करा.': 'Copy your feedback manually and post it on Google Maps.',
    ' Google Maps उघडण्यासाठी खालील link वापरा.': ' Use the link below to open Google Maps.',
    'Google Maps उघडा': 'Open Google Maps',
    'शाखा निवडून संपर्क साधा': 'Choose a branch to get in touch',
    'फोन नंबर उपलब्ध नाही': 'Phone number unavailable',
    'WhatsApp नंबर उपलब्ध नाही': 'WhatsApp number unavailable',
    'या शाखेचा फोन नंबर उपलब्ध नाही': 'Phone number unavailable for this branch',
    'या शाखेचा WhatsApp नंबर उपलब्ध नाही': 'WhatsApp number unavailable for this branch',
    'Hotel Sasarwadi च्या पाच शाखा': 'Five Hotel Sasarwadi branches',
    'पाच शाखा • Pune & PCMC': 'Five branches • Pune & PCMC',
    '५ शाखा • Pune & PCMC': '5 branches • Pune & PCMC',
    'पाच शाखा': 'Five Branches',
    'पाटलांची सासरवाडी लोगो': 'Patilanchi Sasarwadi logo'
  };

  const enToMr = {
    'Copy feedback & open Google Maps': 'अभिप्राय कॉपी करा आणि Google Maps उघडा',
    'Rating': 'रेटिंग',
    'Quick links': 'महत्त्वाचे दुवे',
    'Connect': 'संपर्क',
    'Photo source & licence': 'फोटो स्रोत आणि परवाना',
    'Reference photo / licence': 'संदर्भ फोटो / परवाना',
    'Search menu': 'मेनू शोधा',
    'Call': 'कॉल',
    'Directions': 'दिशा',
    'Google Reviews': 'Google Reviews',
    'Google Maps': 'Google Maps',
    'WhatsApp enquiry': 'WhatsApp चौकशी',
    'Location': 'ठिकाण',
    'Google reviews वाचा': 'Read Google reviews',
    'Google reviews': 'Google reviews',
    'View details': 'तपशील पहा',
    'Branches & Contact': 'शाखा आणि संपर्क',
    'Choose a branch to call, view its address and directions, or contact it on WhatsApp.': 'शाखा निवडा आणि फोन, पत्ता, दिशा किंवा WhatsApp वर संपर्क साधा.',
    'Select View to see branch details; call, get directions, or contact the branch on WhatsApp.': 'शाखेची माहिती पाहण्यासाठी View दाबा; फोन, पत्ता किंवा WhatsApp वर संपर्क साधा.',
    'View branch details for the phone number, address and WhatsApp contact.': 'फोन, पत्ता आणि WhatsApp संपर्कासाठी शाखेचे तपशील पाहा.',
    'Owner:': 'मालक:',
    'Phone:': 'फोन:',
    'Genuine Customer Reviews': 'ग्राहकांचे खरे अभिप्राय',
    'Customer Reviews': 'ग्राहकांचे अभिप्राय',
    'These are sample reviews only, not feedback from actual customers.': 'हे फक्त नमुना reviews आहेत; वास्तविक ग्राहकांचे अभिप्राय नाहीत.',
    '“The spices tasted great, and I really enjoyed the meal.”': '“मसाल्यांची चव छान आणि जेवण मनापासून आवडले.”',
    '“The bhakri and curry made a delicious combination.”': '“भाकरी आणि रस्सा यांची जोडी चविष्ट वाटली.”',
    '“We had a lovely meal with the family.”': '“कुटुंबासोबत छान जेवणाचा अनुभव मिळाला.”',
    'Rating: 5 out of 5': 'रेटिंग: ५ पैकी ५',
    'Rating: 4 out of 5': 'रेटिंग: ५ पैकी ४',
    'Your Feedback Matters': 'तुमचे मत महत्त्वाचे',
    'Your experience can help others choose the right branch.': 'तुमचा अनुभव इतरांना योग्य शाखा निवडायला मदत करू शकतो.',
    'Three simple steps to share feedback:': 'अभिप्राय देण्यासाठी फक्त तीन सोप्या पायऱ्या:',
    'Choose a branch and rating': 'शाखा आणि रेटिंग निवडा',
    'Write about your experience': 'तुमचा अनुभव लिहा',
    'Copy it and post it yourself on Google Maps': 'कॉपी करून Google Maps वर स्वतः पोस्ट करा',
    'Nothing is posted without your consent.': 'तुमच्या संमतीशिवाय काहीही पोस्ट होत नाही.',
    'Explore More': 'अधिक जाणून घ्या',
    'Food culture, dishes and frequently asked questions': 'खाद्यसंस्कृती, पदार्थ आणि वारंवार विचारलेले प्रश्न',
    'Explore the menu, traditions and useful questions before visiting.': 'मेनू, परंपरा आणि भेटीपूर्वीचे उपयुक्त प्रश्न जाणून घ्या.',
    'CHOOSE A NEARBY BRANCH': 'जवळची शाखा निवडा',
    'Read genuine reviews for each branch on Google Maps or share your experience.': 'Google Maps वर प्रत्येक शाखेचे प्रत्यक्ष reviews वाचा किंवा तुमचा अनुभव पोस्ट करा.',
    'WhatsApp': 'WhatsApp',
    'Instagram': 'Instagram',
    'Open Google Maps': 'Google Maps उघडा',
    'Chat': 'चॅट',
    'Hours pending': 'वेळ उपलब्ध नाही',
    'Number pending': 'क्रमांक उपलब्ध नाही',
    'Price pending': 'दर उपलब्ध नाही',
    'Contact number: confirmation pending': 'फोन नंबरची खात्री बाकी आहे',
    'Home': 'मुख्यपृष्ठ',
    'About Us': 'आमच्याबद्दल',
    'Menu': 'मेनू',
    'Our Branches': 'आमच्या शाखा',
    'Pimple Saudagar': 'पिंपळे सौदागर',
    'Moshi': 'मोशी',
    'Kharadi': 'खराडी',
    'Baner': 'बाणेर',
    'Wakad': 'वाकड',
    'MUTTON KHANAVAL': 'मटण खानावळ',
    'HOTEL SASARWADI • PUNE & PCMC': 'हॉटेल सासरवाडी • पुणे आणि PCMC',
    'FIVE LOCATIONS • ONE SASARWADI': 'पाच ठिकाणे • एक सासरवाडी',
    '01 / 05': '०१ / ०५',
    '02 / 05': '०२ / ०५',
    '03 / 05': '०३ / ०५',
    '04 / 05': '०४ / ०५',
    '05 / 05': '०५ / ०५',
    'Opposite CNG petrol pump, Kate Vasti, Pimple Saudagar, Pimpri-Chinchwad, Maharashtra 411027': 'सीएनजी पेट्रोल पंपासमोर, काटे वस्ती, पिंपळे सौदागर, पिंपरी-चिंचवड, महाराष्ट्र ४११०२७',
    'Pune - Nashik Highway, near Priya Electronics, Moshi Gaon, Moshi, Pimpri-Chinchwad, Maharashtra 411070': 'पुणे-नाशिक महामार्ग, प्रिया इलेक्ट्रॉनिक्सजवळ, मोशी गाव, मोशी, पिंपरी-चिंचवड, महाराष्ट्र ४११०७०',
    'Shop No.33, Kodre Plaza Zen Estate, Riverfront Rd, Tukaram Nagar, Kharadi, Pune, Maharashtra 411014': 'दुकान क्र. ३३, कोद्रे प्लाझा झेन इस्टेट, रिव्हरफ्रंट रोड, तुकाराम नगर, खराडी, पुणे, महाराष्ट्र ४११०१४',
    'Nakshatra Row house, Veerbhadra Nagar Rd, Rajyog Society, Veerbhadra Nagar, Baner, Pune, Maharashtra 411069': 'नक्षत्र रो हाऊस, वीरभद्र नगर रोड, राजयोग सोसायटी, वीरभद्र नगर, बाणेर, पुणे, महाराष्ट्र ४११०६९',
    'Society, Mankar Chowk Rd, opposite Kalpataru Harmony, Kaspate Wasti, Wakad, Pimpri-Chinchwad, Maharashtra 411057': 'सोसायटी, मानकर चौक रोड, कल्पतरू हार्मनीसमोर, कस्पटे वस्ती, वाकड, पिंपरी-चिंचवड, महाराष्ट्र ४११०५७',
    'Photo Gallery': 'फोटो गॅलरी',
    'Contact & Feedback': 'संपर्क व अभिप्राय',
    'Branch contact details': 'शाखेचा संपर्क तपशील',
    'Close': 'बंद करा',
    'Your Feedback': 'तुमचा अभिप्राय',
    'Name': 'नाव',
    'Branch': 'शाखा',
    'Feedback': 'अभिप्राय',
    'Choose a Branch': 'शाखा निवडा',
    'View Menu': 'मेनू पाहा',
    'Find a Branch': 'शाखा शोधा',
    'Read Google reviews': 'Google reviews वाचा',
    'Choose your nearest Sasarwadi branch': 'तुमच्या जवळची सासरवाडी शाखा निवडा',
    'Search Dishes': 'पदार्थ शोधा',
    'Choose a branch to get in touch': 'शाखा निवडून संपर्क साधा',
    'Phone number unavailable': 'फोन नंबर उपलब्ध नाही',
    'WhatsApp number unavailable': 'WhatsApp नंबर उपलब्ध नाही',
    'Phone number unavailable for this branch': 'या शाखेचा फोन नंबर उपलब्ध नाही',
    'WhatsApp number unavailable for this branch': 'या शाखेचा WhatsApp नंबर उपलब्ध नाही',
    'Read and post genuine customer reviews on Google Maps.': 'Google Mapsवरील खरे customer reviews वाचा आणि पोस्ट करा.',
    'Minced mutton cooked with spices.': 'बारीक मटण आणि मसाले.'
  };

  const attributeNames = ['alt', 'aria-label', 'placeholder', 'title'];
  const textOriginals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const titleOriginal = document.title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const descriptionOriginal = descriptionMeta ? descriptionMeta.content : '';
  const languageButton = document.getElementById('language-toggle');
  const params = new URLSearchParams(location.search);
  let language = params.get('lang') === 'en' ? 'en' : 'mr';

  if (!params.has('lang')) {
    try {
      if (localStorage.getItem('sasarwadi-language') === 'en') language = 'en';
    } catch (error) {
      console.warn('Language preference could not be loaded.', error);
    }
  }

  function translateText(value, targetLanguage) {
    const trimmed = value.trim();
    const translations = targetLanguage === 'en' ? mrToEn : enToMr;
    let translated = translations[trimmed] || trimmed;
    if (targetLanguage === 'en') {
      const copied = trimmed.match(/^Feedback copied\. Google Maps मध्ये ([1-5]) stars निवडा आणि feedback paste करून Post करा\.(.*)$/);
      if (copied) {
        const count = Number(copied[1]);
        const suffix = copied[2].includes('Google Maps उघडण्यासाठी')
          ? ' Use the link below to open Google Maps.'
          : '';
        translated = 'Feedback copied. Select ' + count + (count === 1 ? ' star' : ' stars') +
          ' on Google Maps, paste your feedback and post it.' + suffix;
      }
    }
    return value.replace(trimmed, translated);
  }

  function translateTextNode(node) {
    if (!node.parentElement || node.parentElement.closest('script,style,template,#language-toggle')) return;
    if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
    node.nodeValue = translateText(textOriginals.get(node), language);
  }

  function translateAttributes(element) {
    if (!(element instanceof Element)) return;
    let originals = attributeOriginals.get(element);
    if (!originals) {
      originals = new Map();
      attributeOriginals.set(element, originals);
    }
    attributeNames.forEach(name => {
      if (!element.hasAttribute(name)) return;
      if (!originals.has(name)) originals.set(name, element.getAttribute(name));
      element.setAttribute(name, translateText(originals.get(name), language));
    });
  }

  function translateSubtree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (!(root instanceof Element) || root.matches('script,style,template')) return;
    translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    root.querySelectorAll('*').forEach(translateAttributes);
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    window.siteLanguage = language;
    document.documentElement.lang = language;
    document.body.classList.toggle('lang-en', language === 'en');
    document.title = translateText(titleOriginal, language);
    if (descriptionMeta) descriptionMeta.content = translateText(descriptionOriginal, language);
    translateSubtree(document.body);

    if (languageButton) {
      languageButton.textContent = language === 'en' ? 'मराठी' : 'English';
      languageButton.setAttribute('aria-label', language === 'en' ? 'मराठीमध्ये बदला' : 'Switch to English');
      languageButton.setAttribute('aria-pressed', String(language === 'en'));
    }

    if (window.refreshBranchActionLanguage) window.refreshBranchActionLanguage();
  }

  if (languageButton) {
    languageButton.addEventListener('click', () => {
      const nextLanguage = language === 'en' ? 'mr' : 'en';
      applyLanguage(nextLanguage);
      try {
        localStorage.setItem('sasarwadi-language', nextLanguage);
      } catch (error) {
        console.warn('Language preference could not be saved.', error);
      }
    });
  }

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || anchor.target === '_blank') return;
    const destination = new URL(anchor.href, location.href);
    if (destination.protocol !== location.protocol || !/\.html?$/i.test(destination.pathname)) return;
    if (language === 'en') destination.searchParams.set('lang', 'en');
    else destination.searchParams.delete('lang');
    anchor.href = destination.href;
  });

  const observer = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(translateSubtree));
  });
  observer.observe(document.body, { childList: true, subtree: true });
  applyLanguage(language);
})();
