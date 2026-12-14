import HomePage from '@/features/home/page';
import Layout from '@/app/layouts/Layout';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '@/app/router/routePaths';
import AboutUsPage from '@/features/about/page';
import ProjectsPage from '@/features/projects/page';
import BlogsPage from '@/features/blogs/page';
import CareerPage from '@/features/career/page';
import ApplicationFormPage from '@/features/application-form/page';
import LoginPage from '@/features/login/page';
import JobSearchPage from '@/features/jobsearch/page';
import ProjectDetails from '@/features/project-details/page';
import ContactPage from '@/features/contact/page';
import LifeStylePage from '@/features/lifestyle/page';
import MediaPage from '@/features/media/page';
import Disclaimer from '@/features/disclaimer/page';
import TermsAndCondition from '@/features/terms-and-condition/page';
import PrivacyPolicy from '@/features/privacy-policy/page';
import ChannelPartnerRegistrationPage from '@/features/register/channelPartner/pages/ChannelPartnerRegistrationPage';
import RedevelopmentRegistrationPage from '@/features/register/redevelopment/pages/RedevelopmentRegistrationPage';
import RedevelopmentLandPage from '@/features/register/redevelopmentLand/pages/RedevelopmentLandPage';
import VendorRegistrationPage from '@/features/register/vendor/pages/VendorRegistrationPage';

const MainRouter: React.FC = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Layout />}>
        <Route
          index
          element={<Navigate to={`/${ROUTES.HOMEPAGE}`} replace />}
        />
        <Route path={ROUTES.HOMEPAGE} element={<HomePage />} />
        <Route path={ROUTES.ABOUT} element={<AboutUsPage />} />
        <Route path={ROUTES.LIFESTYLE} element={<LifeStylePage />} />
        <Route path={ROUTES.MEDIA} element={<MediaPage />} />
        <Route path={ROUTES.PROJECTS} element={<ProjectsPage />} />
        <Route path={ROUTES.PROJECT} element={<ProjectDetails />} />
        <Route path={ROUTES.BLOGS} element={<BlogsPage />} />
        <Route path={ROUTES.CAREER} element={<CareerPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.JOB_SEARCH} element={<JobSearchPage />} />
        <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />
        <Route path={ROUTES.TERMS} element={<TermsAndCondition />} />
        <Route path={ROUTES.DISCLAIMER} element={<Disclaimer />} />

        <Route
          path={ROUTES.APPLICATION_FORM}
          element={<ApplicationFormPage />}
        />
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />

        <Route path={ROUTES.REGISTER_CHANNEL_PARTNER} element={<ChannelPartnerRegistrationPage />} />
        <Route path={ROUTES.REGISTER_REDEVELOPMENT_MAIN} element={<RedevelopmentRegistrationPage />} />
        <Route path={ROUTES.REGISTER_REDEVELOPMENT_LAND} element={<RedevelopmentLandPage />} />
        <Route path={ROUTES.REGISTER_VENDOR_MANAGEMENT} element={<VendorRegistrationPage />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />

    </Routes>
  );
};

export default MainRouter;
