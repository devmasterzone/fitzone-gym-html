const gymData = {
  services: [
    { icon: 'bi-bar-chart-fill', title: 'Weight Training', description: 'Build lean muscle and strength with guided resistance workouts.' },
    { icon: 'bi-heart-pulse-fill', title: 'Cardio Training', description: 'Boost stamina and burn calories with high-energy cardio sessions.' },
    { icon: 'bi-person-bounding-box', title: 'Personal Training', description: 'One-to-one coaching with custom workout and progress tracking.' },
    { icon: 'bi-flower1', title: 'Yoga', description: 'Improve flexibility, balance and mental focus with expert yoga classes.' },
    { icon: 'bi-music-note-beamed', title: 'Zumba', description: 'Dance-based workouts for fun fat burning and better endurance.' },
    { icon: 'bi-lightning-charge-fill', title: 'CrossFit', description: 'Functional fitness training with strength, speed and conditioning.' },
    { icon: 'bi-fire', title: 'Fat Loss Program', description: 'Structured workouts and nutrition guidance for weight management.' },
    { icon: 'bi-trophy-fill', title: 'Muscle Gain Program', description: 'Progressive training plans designed for muscle growth and strength.' },
    { icon: 'bi-clipboard2-pulse-fill', title: 'Diet Consultation', description: 'Practical nutrition support to match your fitness goal.' }
  ],
  plans: [
    { name: 'Basic Plan', price: '₹999', duration: 'Monthly', popular: false, features: ['Gym access', 'Cardio zone', 'Locker facility', 'Basic support'] },
    { name: 'Standard Plan', price: '₹1,999', duration: 'Monthly', popular: true, features: ['Gym access', 'Cardio + strength', 'Group classes', 'Monthly assessment'] },
    { name: 'Premium Plan', price: '₹3,499', duration: 'Monthly', popular: false, features: ['All access', 'Yoga + Zumba', 'Diet consultation', 'Priority support'] },
    { name: 'Personal Training', price: '₹6,999', duration: 'Monthly', popular: false, features: ['Dedicated trainer', 'Custom workout', 'Weekly tracking', 'Nutrition guidance'] }
  ],
  trainers: [
    { name: 'Rahul Sharma', specialization: 'Strength Coach', experience: '8 Years', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80' },
    { name: 'Priya Mehta', specialization: 'Yoga & Mobility', experience: '6 Years', image: 'https://images.unsplash.com/photo-1609899464926-c784894b2185?auto=format&fit=crop&w=700&q=80' },
    { name: 'Aman Verma', specialization: 'CrossFit Trainer', experience: '7 Years', image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=700&q=80' },
    { name: 'Neha Patil', specialization: 'Fat Loss Expert', experience: '5 Years', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=80' }
  ],
  schedule: [
    { day: 'Monday', time: '6:00 AM - 7:00 AM', className: 'Cardio Blast', trainer: 'Rahul Sharma' },
    { day: 'Tuesday', time: '7:00 AM - 8:00 AM', className: 'Yoga Flow', trainer: 'Priya Mehta' },
    { day: 'Wednesday', time: '6:30 PM - 7:30 PM', className: 'CrossFit', trainer: 'Aman Verma' },
    { day: 'Thursday', time: '7:00 PM - 8:00 PM', className: 'Zumba', trainer: 'Neha Patil' },
    { day: 'Friday', time: '6:00 AM - 7:00 AM', className: 'Strength Training', trainer: 'Rahul Sharma' },
    { day: 'Saturday', time: '8:00 AM - 9:00 AM', className: 'Fat Loss Bootcamp', trainer: 'Neha Patil' }
  ],
  gallery: [
    { title: 'Equipment Zone', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80' },
    { title: 'Strength Area', image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=900&q=80' },
    { title: 'Group Classes', image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=80' },
    { title: 'Personal Training', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80' },
    { title: 'Transformation', image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80' },
    { title: 'Fitness Events', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80' }
  ],
  testimonials: [
    { name: 'Rohit Jadhav', image: 'https://randomuser.me/api/portraits/men/32.jpg', review: 'FitZone helped me lose 12 kg in 4 months. Trainers are supportive and plans are easy to follow.', story: 'Lost 12 kg' },
    { name: 'Sneha Kulkarni', image: 'https://randomuser.me/api/portraits/women/44.jpg', review: 'The gym has a premium vibe and the yoga classes improved my flexibility and energy.', story: 'Improved flexibility' },
    { name: 'Karan Singh', image: 'https://randomuser.me/api/portraits/men/71.jpg', review: 'Personal training is excellent. I gained strength and learned correct workout technique.', story: 'Gained muscle' }
  ],
  blogs: [
    { title: 'Top 7 Workout Tips For Beginners', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80', description: 'Simple training tips to start your fitness journey safely and consistently.' },
    { title: 'Diet Plan For Fat Loss', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80', description: 'Learn how to build a balanced plate for sustainable fat loss results.' },
    { title: 'How To Stay Motivated', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80', description: 'Practical habits to stay consistent even when motivation is low.' }
  ],
  faqs: [
    { question: 'Can I book a free trial?', answer: 'Yes, you can submit the contact form or call us to book your free trial session.' },
    { question: 'Do you provide personal training?', answer: 'Yes, we provide dedicated personal training plans with progress tracking and diet guidance.' },
    { question: 'Is the gym suitable for beginners?', answer: 'Absolutely. Our trainers guide beginners with safe techniques and progressive plans.' },
    { question: 'Do you have group classes?', answer: 'Yes, we offer yoga, zumba, cardio, CrossFit and fat loss bootcamp classes.' }
  ],
  adminStats: [
    { icon: 'bi-people-fill', title: 'Total Members', value: '2,500+' },
    { icon: 'bi-person-badge-fill', title: 'Total Trainers', value: '18' },
    { icon: 'bi-card-checklist', title: 'Active Plans', value: '4' },
    { icon: 'bi-chat-left-text-fill', title: 'Enquiries', value: '128' },
    { icon: 'bi-credit-card-fill', title: 'Payments', value: '₹8.5L' },
    { icon: 'bi-calendar2-week-fill', title: 'Classes', value: '45+' }
  ]
};
