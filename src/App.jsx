import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { BookOpen, Users, Lightbulb, Target, GraduationCap, Briefcase, Code, Brain, TrendingUp, FileText, Download } from 'lucide-react'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  )
}

function HomePage() {
  const downloadMOU = () => {
    // This would typically download the MOU file
    alert('MOU download functionality would be implemented here')
  }

  const downloadCurriculum = () => {
    // This would typically download the curriculum file
    alert('Curriculum download functionality would be implemented here')
  }

  const downloadResearch = () => {
    // This would typically download the research file
    alert('Research findings download functionality would be implemented here')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <Brain className="h-12 w-12 text-blue-600 mr-3" />
          <h1 className="text-4xl font-bold text-gray-900">Data & AI University Collaboration</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Bridging the gap between academic excellence and industry innovation through cutting-edge Data & AI education
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <Badge variant="secondary" className="px-4 py-2">
            <GraduationCap className="h-4 w-4 mr-2" />
            B.Tech & MCA Programs
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <Briefcase className="h-4 w-4 mr-2" />
            Industry Partnership
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <Code className="h-4 w-4 mr-2" />
            E-Learning Platform
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-6 w-6 text-blue-600 mr-2" />
                  Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Enhance curriculum relevance with cutting-edge AI</li>
                  <li>• Foster practical skills through hands-on projects</li>
                  <li>• Promote research and innovation</li>
                  <li>• Develop entrepreneurial mindset</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-6 w-6 text-green-600 mr-2" />
                  Collaboration Areas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Curriculum design and review</li>
                  <li>• Guest lectures and workshops</li>
                  <li>• Internship via e-learning platform</li>
                  <li>• Joint research projects</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="h-6 w-6 text-orange-600 mr-2" />
                  Innovation Focus
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Generative AI applications</li>
                  <li>• Machine Learning & NLP</li>
                  <li>• Big Data technologies</li>
                  <li>• AI ethics and governance</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* E-Learning Platform Highlight */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardHeader>
              <CardTitle className="text-2xl">E-Learning Platform for Internships</CardTitle>
              <CardDescription className="text-blue-100">
                Providing structured internship experiences through innovative online learning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Platform Features:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Simulated real-world projects</li>
                    <li>• Interactive case studies</li>
                    <li>• Mentorship and guidance</li>
                    <li>• Portfolio development</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Student Benefits:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Practical experience without client dependency</li>
                    <li>• Flexible learning schedule</li>
                    <li>• Industry-relevant skill development</li>
                    <li>• Career guidance and networking</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Impact on Hiring */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-6 w-6 text-purple-600 mr-2" />
                Impact on Hiring Process
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Industry Requirements:</h4>
                  <div className="space-y-2">
                    <Badge variant="outline">Python Programming</Badge>
                    <Badge variant="outline">Machine Learning</Badge>
                    <Badge variant="outline">Data Analysis</Badge>
                    <Badge variant="outline">Cloud Platforms</Badge>
                    <Badge variant="outline">MLOps</Badge>
                    <Badge variant="outline">Generative AI</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Market Insights:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• 23% higher wages for AI-skilled candidates</li>
                    <li>• Reduced hiring time with AI automation</li>
                    <li>• Increased demand for Data Scientists</li>
                    <li>• Growing need for AI Engineers</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="curriculum" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Framework for B.Tech and MCA Programs</CardTitle>
              <CardDescription>
                Comprehensive curriculum designed to integrate cutting-edge Data & AI technologies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="btech" className="w-full">
                <TabsList>
                  <TabsTrigger value="btech">B.Tech Program</TabsTrigger>
                  <TabsTrigger value="mca">MCA Program</TabsTrigger>
                </TabsList>
                
                <TabsContent value="btech" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Year 1-2: Foundation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1 text-sm">
                          <li>• Mathematics for AI</li>
                          <li>• Python Programming</li>
                          <li>• Introduction to Data Science</li>
                          <li>• Basic Machine Learning</li>
                          <li>• Database Management</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Year 3-4: Advanced</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1 text-sm">
                          <li>• Deep Learning & Neural Networks</li>
                          <li>• Generative AI Applications</li>
                          <li>• Big Data Technologies</li>
                          <li>• AI Ethics and Governance</li>
                          <li>• Capstone Projects</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="mca" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Semester 1-2: Advanced Foundations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1 text-sm">
                          <li>• Advanced Machine Learning</li>
                          <li>• Advanced NLP & LLMs</li>
                          <li>• Big Data Architectures</li>
                          <li>• Research Methodologies</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Semester 3-4: Specialization</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1 text-sm">
                          <li>• Generative AI for Industry</li>
                          <li>• AI System Design & Deployment</li>
                          <li>• Thesis/Dissertation</li>
                          <li>• Industry Projects</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="research" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Research Findings & Industry Trends</CardTitle>
              <CardDescription>
                Comprehensive analysis of current Data & AI landscape and its impact on education
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Cutting-Edge Technologies:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong>Generative AI:</strong> Rapidly evolving with applications in content creation and automation</li>
                    <li>• <strong>Machine Learning:</strong> Core component with advances in algorithms and real-time decision-making</li>
                    <li>• <strong>Natural Language Processing:</strong> Advanced capabilities for human-AI interaction</li>
                    <li>• <strong>AI-driven Algorithms:</strong> Enhanced performance in various sectors</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">University-Industry Collaboration Models:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong>Technology Transfer:</strong> Knowledge and technology transfer from universities to industry</li>
                    <li>• <strong>Curriculum Innovation:</strong> Industry input for relevant and up-to-date curricula</li>
                    <li>• <strong>Talent Development:</strong> Practical experience and employment opportunities</li>
                    <li>• <strong>Research Partnerships:</strong> Joint projects and publications</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-6 w-6 text-blue-600 mr-2" />
                Available Documents
              </CardTitle>
              <CardDescription>
                Download comprehensive documentation for the Data & AI collaboration framework
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">MOU Draft</CardTitle>
                    <CardDescription>
                      Memorandum of Understanding for university collaboration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={downloadMOU} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download MOU
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">Curriculum Framework</CardTitle>
                    <CardDescription>
                      Detailed curriculum for B.Tech and MCA programs
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={downloadCurriculum} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Curriculum
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">Research Findings</CardTitle>
                    <CardDescription>
                      Industry trends and hiring impact analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={downloadResearch} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Research
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600">
        <p>© 2025 Data & AI University Collaboration Initiative</p>
        <p className="text-sm mt-2">Bridging academia and industry through innovative education</p>
      </footer>
    </div>
  )
}

export default App

