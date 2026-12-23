
const employee = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@company.com",
    password: "123",
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Complete Homepage Design",
        taskDescription: "Design and finalize the homepage UI with responsive layouts.",
        taskDate: "2026-12-23",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 2,
        taskTitle: "Create Login Page",
        taskDescription: "Build a modern login page with email and password authentication.",
        taskDate: "2026-12-24",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        taskTitle: "Update Color Palette",
        taskDescription: "Update the application's color scheme according to the latest design guidelines.",
        taskDate: "2026-12-18",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        taskTitle: "Prepare UI Components",
        taskDescription: "Create reusable buttons, input fields, cards, and navigation components.",
        taskDate: "2026-12-25",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 5,
        taskTitle: "Submit Design Report",
        taskDescription: "Prepare and submit the weekly UI design progress report.",
        taskDate: "2026-12-20",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstName: "Amit",
    email: "employee2@company.com",
    password: "123",
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Develop REST API",
        taskDescription: "Build REST API endpoints for user registration and authentication.",
        taskDate: "2026-12-23",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 2,
        taskTitle: "Fix Database Connection",
        taskDescription: "Investigate and resolve intermittent database connection failures.",
        taskDate: "2026-12-24",
        category: "Bug Fixing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        taskTitle: "Optimize API Performance",
        taskDescription: "Improve API response time by optimizing database queries.",
        taskDate: "2026-12-19",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        taskTitle: "Write API Documentation",
        taskDescription: "Document all available API endpoints with request and response examples.",
        taskDate: "2026-12-26",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 5,
        taskTitle: "Implement Password Reset",
        taskDescription: "Implement the forgot password and password reset functionality.",
        taskDate: "2026-12-20",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Priya",
    email: "employee3@company.com",
    password: "123",
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Create Marketing Campaign",
        taskDescription: "Plan a digital marketing campaign for the upcoming product launch.",
        taskDate: "2026-12-23",
        category: "Marketing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 2,
        taskTitle: "Analyze Customer Feedback",
        taskDescription: "Analyze customer feedback and identify common improvement areas.",
        taskDate: "2026-12-24",
        category: "Research",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        taskTitle: "Prepare Social Media Posts",
        taskDescription: "Create and schedule social media posts for the next product campaign.",
        taskDate: "2026-12-18",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        taskTitle: "Competitor Analysis",
        taskDescription: "Research competitors and prepare a comparison report.",
        taskDate: "2026-12-25",
        category: "Research",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 5,
        taskTitle: "Prepare Monthly Report",
        taskDescription: "Prepare the monthly marketing performance report.",
        taskDate: "2026-12-19",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@company.com",
    password: "123",
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Perform Application Testing",
        taskDescription: "Perform functional testing on all major application modules.",
        taskDate: "2026-12-23",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 2,
        taskTitle: "Fix UI Bugs",
        taskDescription: "Identify and fix alignment and responsiveness issues across the application.",
        taskDate: "2026-12-24",
        category: "Bug Fixing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        taskTitle: "Regression Testing",
        taskDescription: "Run regression tests to ensure existing features work correctly.",
        taskDate: "2026-12-18",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        taskTitle: "Prepare Test Cases",
        taskDescription: "Write detailed test cases for the payment and authentication modules.",
        taskDate: "2026-12-26",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 5,
        taskTitle: "Verify Payment Gateway",
        taskDescription: "Test payment gateway integration and verify transaction handling.",
        taskDate: "2026-12-20",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@company.com",
    password: "123",
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Develop Dashboard",
        taskDescription: "Develop an interactive dashboard displaying important business metrics.",
        taskDate: "2026-12-23",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 2,
        taskTitle: "Integrate Charts",
        taskDescription: "Integrate interactive charts to visualize monthly business performance.",
        taskDate: "2026-12-25",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        taskTitle: "Create User Profile",
        taskDescription: "Build a user profile section with editable personal information.",
        taskDate: "2026-12-18",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        taskTitle: "Improve Dashboard UI",
        taskDescription: "Improve dashboard spacing, typography, and mobile responsiveness.",
        taskDate: "2026-12-26",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 5,
        taskTitle: "Fix Data Rendering",
        taskDescription: "Resolve issues with missing and incorrectly rendered dashboard data.",
        taskDate: "2026-12-20",
        category: "Bug Fixing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
]
const admin = [
  {
    "id": 1,
    "email": "admin@company.com",
    "password": "123"
  }
]
export const setLocalStorage = () => {
  if (!localStorage.getItem('employees')) {
    localStorage.setItem('employees', JSON.stringify(employee))
  }

  if (!localStorage.getItem('admin')) {
    localStorage.setItem('admin', JSON.stringify(admin))
  }
}

export const getLocalStorage = () => {
  const data1 = JSON.parse(localStorage.getItem('employees') || '[]')
  const data2 = JSON.parse(localStorage.getItem('admin') || '[]')

  return {
    employee: data1,
    admin: data2
  }
}