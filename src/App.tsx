import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import ResearchGoalsPage from '@/pages/ResearchGoalsPage'
import DemandsPage from '@/pages/DemandsPage'
import AssessmentPage from '@/pages/AssessmentPage'
import ExperienceMapPage from '@/pages/ExperienceMapPage'
import SurveysPage from '@/pages/SurveysPage'
import SurveyEditorPage from '@/pages/SurveyEditorPage'
import DistributionPage from '@/pages/DistributionPage'
import DataCollectionPage from '@/pages/DataCollectionPage'
import DataProcessingPage from '@/pages/DataProcessingPage'
import InsightReportPage from '@/pages/InsightReportPage'
import KnowledgeBasePage from '@/pages/KnowledgeBasePage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/demands" replace />} />
        <Route path="/demands" element={<DemandsPage />} />
        <Route path="/research-goals" element={<ResearchGoalsPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/experience-map" element={<ExperienceMapPage />} />
        <Route path="/experience-map/:id" element={<ExperienceMapPage />} />
        <Route path="/surveys" element={<SurveysPage />} />
        <Route path="/surveys/:id/edit" element={<SurveyEditorPage />} />
        <Route path="/surveys/:id/distribution" element={<DistributionPage />} />
        <Route path="/surveys/:id/data" element={<DataCollectionPage />} />
        <Route path="/surveys/:id/analysis" element={<DataProcessingPage />} />
        <Route path="/data-processing" element={<DataProcessingPage />} />
        <Route path="/insight-reports" element={<InsightReportPage />} />
        <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
      </Routes>
    </Layout>
  )
}

export default App
