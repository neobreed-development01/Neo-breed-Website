import { useState } from 'react';

// Email routing based on inquiry type
const getEmailRoute = (interest) => {
  const routes = {
    'Investment Partnership - Explore joint ventures and strategic investments': 'investments@neobreed.co.za',
    'Business Development Services - Scale your company with our expertise': 'business@neobreed.co.za',
    'Technology Solutions - Custom software, web & mobile development': 'tech@neobreed.co.za',
    'Marketing & Branding - Digital marketing and brand development': 'marketing@neobreed.co.za',
    'Strategic Consulting - Business optimization and growth strategies': 'consulting@neobreed.co.za',
    'Asset Management - Investment opportunities and portfolio management': 'assets@neobreed.co.za',
    'Startup Incubation - Early-stage business development and mentoring': 'startups@neobreed.co.za',
    'Enterprise Solutions - Large-scale business transformation projects': 'enterprise@neobreed.co.za',
    'Partnership Opportunities - Collaborate with Neo Breed Holdings': 'partnerships@neobreed.co.za',
    'Career Opportunities - Join our growing team': 'careers@neobreed.co.za',
    'Media & Press Inquiries - Interview requests and media relations': 'media@neobreed.co.za',
    'General Inquiry - Other questions or information requests': 'info@neobreed.co.za'
  };
  
  return routes[interest] || 'info@neobreed.co.za';
};

// Department routing for follow-up
const getDepartmentInfo = (interest) => {
  const departments = {
    'Investment Partnership - Explore joint ventures and strategic investments': {
      department: 'Investment Team',
      specialist: 'Senior Investment Analyst',
      nextStep: 'Investment opportunity assessment'
    },
    'Business Development Services - Scale your company with our expertise': {
      department: 'Business Development',
      specialist: 'Business Growth Consultant',
      nextStep: 'Growth strategy session'
    },
    'Technology Solutions - Custom software, web & mobile development': {
      department: 'Technology Solutions',
      specialist: 'Lead Solutions Architect',
      nextStep: 'Technical requirements analysis'
    },
    'Marketing & Branding - Digital marketing and brand development': {
      department: 'Marketing Team',
      specialist: 'Brand Strategy Director',
      nextStep: 'Marketing audit and strategy call'
    },
    'Strategic Consulting - Business optimization and growth strategies': {
      department: 'Strategic Consulting',
      specialist: 'Senior Business Consultant',
      nextStep: 'Business diagnostic session'
    },
    'Asset Management - Investment opportunities and portfolio management': {
      department: 'Asset Management',
      specialist: 'Portfolio Manager',
      nextStep: 'Portfolio review meeting'
    },
    'Startup Incubation - Early-stage business development and mentoring': {
      department: 'Startup Incubator',
      specialist: 'Startup Mentor',
      nextStep: 'Startup evaluation session'
    },
    'Enterprise Solutions - Large-scale business transformation projects': {
      department: 'Enterprise Solutions',
      specialist: 'Enterprise Consultant',
      nextStep: 'Enterprise assessment call'
    },
    'Partnership Opportunities - Collaborate with Neo Breed Holdings': {
      department: 'Partnerships',
      specialist: 'Partnership Director',
      nextStep: 'Partnership exploration meeting'
    },
    'Career Opportunities - Join our growing team': {
      department: 'Human Resources',
      specialist: 'Talent Acquisition Specialist',
      nextStep: 'Career discussion and role matching'
    },
    'Media & Press Inquiries - Interview requests and media relations': {
      department: 'Communications',
      specialist: 'Communications Manager',
      nextStep: 'Media briefing and interview scheduling'
    },
    'General Inquiry - Other questions or information requests': {
      department: 'Customer Success',
      specialist: 'Client Relations Manager',
      nextStep: 'Information gathering and routing'
    }
  };
  
  return departments[interest] || departments['General Inquiry - Other questions or information requests'];
};

export const useContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    interest: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [routingInfo, setRoutingInfo] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Get routing information
      const emailRoute = getEmailRoute(formData.interest);
      const departmentInfo = getDepartmentInfo(formData.interest);
      
      // In a real application, you would send this to your backend
      const submissionData = {
        ...formData,
        routedTo: emailRoute,
        department: departmentInfo.department,
        timestamp: new Date().toISOString(),
        priority: formData.interest.includes('Investment') ? 'high' : 'normal'
      };
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form submitted with routing:', submissionData);
      
      setRoutingInfo({
        email: emailRoute,
        ...departmentInfo
      });
      
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        interest: ''
      });
    } catch (error) {
      console.error('Form submission error:', error);
      // Handle error appropriately
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setRoutingInfo(null);
  };

  return {
    formData,
    isSubmitted,
    isSubmitting,
    routingInfo,
    handleChange,
    handleSubmit,
    resetForm
  };
};
