'use client';
import React, { useState } from 'react';
import { Menu, X, ExternalLink, Mail, Github, Linkedin, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 🎯 CUSTOMIZE THIS SECTION WITH YOUR INFO
  const personalData = {
    name: "Laila Kakar",
    title: "AI Thought Leader - Advisor - Public Speaker",
    email: "laila.kakar@hotmail.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/laila-kakar",
    bio: "Passionate about turning AI innovation into real-world impact.",
  };

  // Add your content to these sections
 const articles = [
    {
    title: "Leveraging AI for Strategic Excellence",
    type: "Speaking", 
    publication: "Data Science Conference Europe",
    date: "November 2025",
    link: "https://www.linkedin.com/posts/data-science-conference_ai-datascience-dsceurope-activity-7361758746651279361-5CtL?utm_source=share&utm_medium=member_desktop&rcm=ACoAABa8xiIBe7SE_gtgwIzbfDmedeVMxIg2OgU",
    image: "/DSC_Europe.jpg", // Optional image
    description: "Keynote on transforming AI from concept to a driver of business strategy.",
  },
  {
    title: "AI-Powered Strategy in the Age of Innovation",
    type: "Speaking",
    publication: "Data Science Conference MENA",
    date: "April 2025",
    link: "https://www.youtube.com/watch?v=rY2jb8xwo-4",
    videoId: "rY2jb8xwo-4",
    description: "Keynote on AI trends and their business impact.",
  },
  {
    title: "The Untapped Gold Mine in the AI Domain",
    type: "Speaking",
    publication: "DeMontfort University Symposium",
    date: "January 2022", 
    link: "https://www.linkedin.com/posts/dmudubai_artificialintelligence-datascience-seminar-activity-6971008501863059457-4Rbe?utm_source=share&utm_medium=member_desktop&rcm=ACoAABa8xiIBe7SE_gtgwIzbfDmedeVMxIg2OgU",
    image: "/DMF.jpg",
    description: "Keynote on how ML can be leveraged to enhance business decision-making."
  },
  {
    title: "Ingrain fact-based decision making into your company DNA",
    type: "Article",
    publication: "Hyperight",
    date: "January 2021",
    link: "https://hyperight.com/ingrain-fact-based-decision-making-into-your-company-dna-interview-with-laila-kakar/",
    image: "/Art1.jpg",
    description: "Interview on instilling fact-based decision-making at the core of business strategy"
  },
  {
    title: "How to Measure the Unmeasurable - Translate SMART Data into Insights",
    type: "Speaking",
    publication: "Data 2030 Summit",
    date: "February 2021",
    link: "https://hyperight.com/ingrain-fact-based-decision-making-into-your-company-dna-interview-with-laila-kakar/",
    image: "/DM2030.jpg",
    description: "Keynote on creating a digitization roadmap and translating SMART data into actionable insights with AI."
  },
  {
    title: "The MTN Journey with Zoho Creator",
    type: "Interview",
    publication: "ZOHO - CreatorStories",
    date: "October 2023",
    link: "https://www.youtube.com/watch?v=AffruT7VgM8",
    videoId: "AffruT7VgM8",
    description: "Podcast on turning organizational data into actionable insights, leveraging data for impactful decisions."
  }
];

  const projects = [
      {
      title: "GenAI Classification Intelligence",
      //tech: "The Hackett Group’s 2022 Digital Awards",
      description: "The solution uses GenAI to dynamically classify data according to a user-specific taxonomy and applies ML to uncover trends and outliers. This enables organizations to identify cost savings opportunities in procurement, optimize asset management in finance, and enhance customer insights, and campaign effectiveness in marketing.",
      link: "https://www.pwc.com/m1/en/publications/reimagining-category-management-with-artificial-intelligence.html"
    },
    {
      title: "Scenario Simulation Optimizer",
      tech: "MENA CIPS Awards 2022",
      description: "The solution streamlines complex multi-unit tender negotiations, identifies key cost drivers, models award scenarios, and leverages ML to predict purchasing prices and generate actionable recommendations—reducing millions of negotiation scenarios to the optimal few.",
      link: "https://group.mtn.com/our-story/spotlights/mtn-gssc-wins-best-use-of-digital-technology-at-cips-mena-procurement-conference/"
    },
    {
      title: "Scenario Simulation Optimizer",
      tech: "The Hackett Group’s 2022 Digital Awards ",
      description: "The solution leverages AI to segment data for actionable insights: in procurement, it analyzes supplier behavior and applies Game Theory to determine optimal negotiation strategies; in sales, it segments customers to identify the most effective engagement and revenue-maximizing strategies, enabling smarter, data-driven decisions.",
      link: "https://www.thehackettgroup.com/podcast/mtn-group-the-hackett-group-2022-digital-award-winner-source-to-purchase/"
    }
  ];

  const passions = [
  {
    title: "EUR MentorME",
    type: "Giving back",
    image: "/MentorME.jpg", // Add your image path
    description: "Mentor at the EUR MentorME program as an alum, providing guidance and support to students in their career and professional development.",
    link: "https://eur.vault.com", // Add link to your photography portfolio if you have one
    date: "2023"
  },
    {
    title: "Scuba Diving",
    type: "Sports",
    description: "Exploring vibrant underwater worlds, encountering diverse marine life, and experiencing the serenity and wonder of the ocean’s depths.",
    link: "#",
    image: "/diving.jpg",
    date: "PADI licensed"
  },
  {
    title: "Travel",
    type: "Exploration",
    description: "Discovering new cultures, meeting diverse people, and gaining fresh perspectives from around the world.",
    link: "#",
    image: "/travel.jpg",
    date: "50+ countries"
  }
];

  const experience = [
    {
      role: "Director | AI & Data Analytics",
      company: "PwC",
      period: "May 2024 - Present"
    },
  {
    role: "Senior Manager", 
    company: "MTN",
    period: "Nov 2018 - Apr 2018"
  },
  {
    role: "Senior Consultant", 
    company: "PwC",
    period: "May 2016 - Nov 2018"
  },
   {
    role: "Research Analyst", 
    company: "NIBC (Investment Bank)",
    period: "Jun 2015 - Mar 2016"
  },
  {
    role: "Data Scientist", 
    company: "TriFinance (Fintech Startup)",
    period: "May 2016 - Nov 2018"
  },
  ];
  const education = [
  {
    degree: "Master of Science in Econometrics and Management Science",
    school: "Erasmus Univeristy of Rotterdam",
    period: "2014 - 2016",
    description: " Specialization: Quantitative Finance \n \nThesis: A Stochastic Markovian Approach of Short Term Prepayment Risk Modeling\n \n"
  },
  {
    degree: "Bachelor of Science in Econometrics and Operational Research",
    school: "Erasmus University of Rotterdam",
    period: "2011 - 2014",
    description: "Minor: Behavioral Finance"
  }
  ,{
    degree: "Research Assistant", 
    school: "Erasmus University Rotterdam",
    period: "Sep 2013 - Sep 2014"
  }
];

const certifications = [
  {
    name: "Professional Scrum Master (PSM I)",
    issuer: "Scrum.org",
    date: "2022",
    link: "https://www.scrum.org/user/1071193"
  },
  {
    name: "SAS Certified Base Programmer - SAS 9",
    issuer: "SAS Institute",
    date: "2022",
    link: "https://www.sas.com/en_us/certification/certification-manager.html"
  }
];
const publications = [
  {
    title: "Genetic distance and differences in happiness across nations: some preliminary evidence.",
    journal: "Journal of Happiness & Well-Being",
    date: "2015",
    //description: "",
    link: "https://pure.eur.nl/en/publications/genetic-distance-and-differences-in-happiness-across-nations-some#:~:text=In%20this%20analysis%2C%20genetic%20distance%20explains%208.4%25,countries%2C%20the%20explained%20variance%20is%20significantly%20reduced."
  }
];
  // Component code - you don't need to change this part
  const Navigation = () => (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold text-gray-900">
            {personalData.name}
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
            <a href="#articles" className="text-gray-700 hover:text-blue-600 transition-colors">Media</a>
            <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors">Solutions</a>
            <a href="#passions" className="text-gray-700 hover:text-blue-600 transition-colors">Passions</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#articles" className="text-gray-700 hover:text-blue-600 transition-colors">Articles</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#passions" className="text-gray-700 hover:text-blue-600 transition-colors">Passions</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

const Hero = () => (
  <section id="home" className="bg-gradient-to-r from-blue-50 to-indigo-50 py-20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        {/* Text Content */}
        <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {personalData.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-6">
            {personalData.title}
          </p>
          <p className="text-lg text-gray-700 mb-8">
            {personalData.bio}
          </p>
          <div className="flex justify-center lg:justify-start space-x-6 mb-8">
            <a href={personalData.github} className="text-gray-600 hover:text-blue-600 transition-colors">
              <Github size={24} />
            </a>
            <a href={personalData.linkedin} className="text-gray-600 hover:text-blue-600 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${personalData.email}`} className="text-gray-600 hover:text-blue-600 transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        {/* Profile Image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="/headshot.jpg" 
                alt={personalData.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">👋</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
const About = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Background</h2>
      
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* Work Experience Column */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white text-xl">💼</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Work Experience</h3>
          </div>
          
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-gray-900 text-sm">{exp.role}</h4>
                <p className="text-blue-600 text-sm font-medium">{exp.company}</p>
                <p className="text-gray-500 text-xs mb-2">{exp.period}</p>
                <p className="text-gray-600 text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white text-xl">🎓</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Education</h3>
          </div>
          
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-gray-900 text-sm">{edu.degree}</h4>
                <p className="text-green-600 text-sm font-medium">{edu.school}</p>
                <p className="text-gray-500 text-xs mb-2">{edu.period}</p>
                {edu.description && (
                  <p className="text-gray-600 text-sm whitespace-pre-line">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Publications Column */}
        <div className="bg-gray-50 rounded-lg p-6">
          {/* Certifications Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white text-sm">🏆</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Certifications</h3>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="border-l-4 border-purple-500 pl-3">
                  <h4 className="font-semibent text-gray-900 text-sm">{cert.name}</h4>
                  <p className="text-purple-600 text-xs font-medium">{cert.issuer}</p>
                  <p className="text-gray-500 text-xs mb-1">{cert.date}</p>
                  {cert.link && (
                    <a 
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="inline-flex items-center text-purple-600 hover:text-purple-800 text-xs"
                    >
                      View Certificate <ExternalLink size={10} className="ml-1" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Publications Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white text-sm">📚</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Publications</h3>
            </div>
            
            <div className="space-y-4">
              {publications.map((pub, index) => (
                <div key={index} className="border-l-4 border-orange-500 pl-3">
                  <h4 className="font-semibold text-gray-900 text-sm">{pub.title}</h4>
                  <p className="text-orange-600 text-xs font-medium">{pub.journal}</p>
                  <p className="text-gray-500 text-xs mb-1">{pub.date}</p>
                  {pub.description && (
                    <p className="text-gray-600 text-xs mb-2">{pub.description}</p>
                  )}
                  {pub.link && (
                    <a 
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="inline-flex items-center text-orange-600 hover:text-orange-800 text-xs"
                    >
                      Read Paper <ExternalLink size={10} className="ml-1" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

{/* CV Download Call-to-Action Banner */}
<div className="lg:max-w-sm mx-auto bg-gray-100 border border-gray-200 rounded-lg p-4 text-center">
  <p className="text-gray-700 text-sm mb-3">
    <span className="font-semibold">Download my complete CV</span> for full details
  </p>
  <a 
    href="#contact"
    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors inline-flex items-center text-sm"
    onClick={(e) => {
      e.preventDefault();
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }}
  >
    <Download size={14} className="mr-1" />
    Download CV
  </a>
</div>
    </div>
  </section>
);

const Articles = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;
  
  // Navigate to previous set of articles
  const goToPrevious = () => {
    setStartIndex(prev => Math.max(0, prev - itemsPerPage));
  };
  
  // Navigate to next set of articles  
  const goToNext = () => {
    setStartIndex(prev => 
      prev + itemsPerPage < articles.length 
        ? prev + itemsPerPage 
        : prev
    );
  };
  
  // Get current visible articles
  const visibleArticles = articles.slice(startIndex, startIndex + itemsPerPage);
  const canGoPrevious = startIndex > 0;
  const canGoNext = startIndex + itemsPerPage < articles.length;

  return (
    <section id="articles" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Insights & Media</h2>
        
        {/* Navigation and Grid Container */}
        <div className="relative">
          {/* Left Arrow */}
          {canGoPrevious && (
            <button
              onClick={goToPrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all hover:bg-gray-50"
              aria-label="Previous articles"
            >
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
          )}
          
          {/* Right Arrow */}
          {canGoNext && (
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all hover:bg-gray-50"
              aria-label="Next articles"
            >
              <ChevronRight size={24} className="text-gray-600" />
            </button>
          )}

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleArticles.map((item, index) => (
              <div key={startIndex + index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* Video/Image Preview */}
                {item.videoId ? (
                  <div className="aspect-video">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${item.videoId}`}
                      title={item.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ) : item.image ? (
                  <div className="aspect-video">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-3xl mb-2">
                        {item.type === 'Podcast' ? '🎧' : 
                         item.type === 'Interview' ? '📺' : 
                         item.type === 'Article' ? '📰' : 
                         item.type === 'Speaking' ? '🎤' : '🎥'}
                      </div>
                      <p className="font-semibold text-sm">{item.type}</p>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      item.type === 'Podcast' ? 'bg-green-100 text-green-800' :
                      item.type === 'Interview' ? 'bg-blue-100 text-blue-800' :
                      item.type === 'Article' ? 'bg-purple-100 text-purple-800' :
                      item.type === 'Speaking' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-gray-500 text-xs">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
                  <p className="text-blue-600 text-sm mb-2 font-medium">{item.publication}</p>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium w-full justify-center"
                  >
                    {item.type === 'Podcast' ? '🎧 Listen' :
                     item.type === 'Interview' ? '📺 Watch' :
                     item.type === 'Speaking' ? '🎤 View' : '📖 Read'}
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {/* Page Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(articles.length / itemsPerPage) }, (_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i * itemsPerPage)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  Math.floor(startIndex / itemsPerPage) === i
                    ? 'bg-blue-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

  const Projects = () => (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Digital Innovations</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
              <h3 className="text-xl font-semibent text-gray-900 mb-2">{project.title}</h3>
              <p className="text-blue-600 text-sm mb-3">{project.tech}</p>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a 
                href={project.link}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                View Media <ExternalLink size={16} className="ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Passions = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;
  
  const goToPrevious = () => {
    setStartIndex(prev => Math.max(0, prev - itemsPerPage));
  };
  
  const goToNext = () => {
    setStartIndex(prev => 
      prev + itemsPerPage < passions.length 
        ? prev + itemsPerPage 
        : prev
    );
  };
  
  const visiblePassions = passions.slice(startIndex, startIndex + itemsPerPage);
  const canGoPrevious = startIndex > 0;
  const canGoNext = startIndex + itemsPerPage < passions.length;

  return (
    <section id="passions" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">My Passions</h2>
        
        <div className="relative">
          {/* Left Arrow */}
          {canGoPrevious && (
            <button
              onClick={goToPrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all hover:bg-gray-50 border"
              aria-label="Previous passions"
            >
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
          )}
          
          {/* Right Arrow */}
          {canGoNext && (
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all hover:bg-gray-50 border"
              aria-label="Next passions"
            >
              <ChevronRight size={24} className="text-gray-600" />
            </button>
          )}

          {/* Passions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePassions.map((item, index) => (
              <div key={startIndex + index} className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                {/* Image or Icon Preview */}
                {item.image ? (
                  <div className="aspect-video">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-r from-indigo-500 to-pink-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">
                        {item.type === 'Creative' ? '📸' : 
                         item.type === 'Adventure' ? '🏔️' : 
                         item.type === 'Culinary' ? '👨‍🍳' : 
                         item.type === 'Learning' ? '📚' : 
                         item.type === 'Exploration' ? '✈️' :
                         item.type === 'Music' ? '🎵' : 
                         item.type === 'Sports' ? '⚽' : '❤️'}
                      </div>
                      <p className="font-semibold text-sm">{item.type}</p>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.type === 'Creative' ? 'bg-purple-100 text-purple-800' :
                      item.type === 'Adventure' ? 'bg-green-100 text-green-800' :
                      item.type === 'Culinary' ? 'bg-orange-100 text-orange-800' :
                      item.type === 'Learning' ? 'bg-blue-100 text-blue-800' :
                      item.type === 'Exploration' ? 'bg-teal-100 text-teal-800' :
                      item.type === 'Music' ? 'bg-pink-100 text-pink-800' :
                      item.type === 'Sports' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-gray-500 text-xs">{item.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                  
                  {item.link && item.link !== '#' && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                    >
                      Learn More
                      <ExternalLink size={14} className="ml-2" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Page Indicators */}
          {passions.length > itemsPerPage && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: Math.ceil(passions.length / itemsPerPage) }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setStartIndex(i * itemsPerPage)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    Math.floor(startIndex / itemsPerPage) === i
                      ? 'bg-indigo-600'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

  const Contact = () => (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          I&apos;m always interested in new opportunities and interesting projects. 
          Let&apos;s connect and discuss how we can work together.
        </p>
        <div className="flex justify-center space-x-6 mb-8">
          <a 
            href={`mailto:${personalData.email}`}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
          >
            <Mail size={20} className="mr-2" />
            Send Email
          </a>
       <a 
  href="/CV_LailaKakar.pdf"
  download="CV_LailaKakar.pdf"
  className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-gray-900 transition-colors inline-flex items-center"
>
  <Download size={20} className="mr-2" />
  Download CV
</a>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Articles />
      <Projects />
      <Passions />
      <Contact />
    </div>
  );
}