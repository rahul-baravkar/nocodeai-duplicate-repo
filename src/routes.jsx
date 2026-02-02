import { BrowserRouter, Routes, Route } from 'react-router-dom'

import {
  AppLayout,
  AuthLayout,
  ProjectLayout,
  SingleProjectLayout,
} from './pages'
import {
  HomePage,
  NotFoundPage,
  SignInPage,
  SignUpPage,
  ProjectDetailsPage,
  ProjectAIModelsPage,
  ProjectDataSourcesPage,
  ProjectEmbeddingModelPage,
} from './pages'
import {
  AiModel,
  AllApplication,
  AppBuilder,
  Application,
  Completed,
  DataSourceSelector,
  Overview,
  Pending,
  Processing,
  RbacTeam,
} from './pages/home/homepages'

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          {/* default */}
         
          {/* auth */}
          <Route path="auth" element={<AuthLayout />}>
            <Route path="sign-in" element={<SignInPage />} />
            <Route path="sign-up" element={<SignUpPage />} />
          </Route>

          {/* knowledge graph */}
           <Route index element={<Overview />} />

          <Route path="overview" element={<Overview />} />
          <Route path="application" element={<Application />}>
            <Route index element={<AllApplication />} />
            <Route path="pending" element={<Pending />} />
            <Route path="completed" element={<Completed />} />
            <Route path="processing" element={<Processing />} />
          </Route>

          <Route path="datasources" element={<DataSourceSelector />}/>

          {/* ================= AiModel ================= */}
          <Route path="aimodel" element={<AiModel />}/>

          <Route path="rbacteam" element={<RbacTeam />} />
          <Route path="appbuilder" element={<AppBuilder />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
