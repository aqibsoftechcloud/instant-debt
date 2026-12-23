import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'

// Secondary routes are code-split; Home stays in the main bundle for fastest first paint.
const page = (loader) => async () => ({ Component: (await loader()).default })

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    HydrateFallback: () => null,
    children: [
      { index: true, element: <Home /> },
      { path: 'credit-card-settlement', lazy: page(() => import('@/pages/CreditCardSettlement')) },
      { path: 'personal-loan-settlement', lazy: page(() => import('@/pages/PersonalLoanSettlement')) },
      { path: 'debt-counselling', lazy: page(() => import('@/pages/DebtCounselling')) },
      { path: 'loan-settlement', lazy: page(() => import('@/pages/LoanSettlement')) },
      { path: 'blogs', lazy: page(() => import('@/pages/Blogs')) },
      { path: 'blogs/:slug', lazy: page(() => import('@/pages/BlogPost')) },
      { path: 'contact', lazy: page(() => import('@/pages/Contact')) },
      { path: 'thank-you', lazy: page(() => import('@/pages/ThankYou')) },
      { path: '*', element: <NotFound /> },
    ],
  },
]
