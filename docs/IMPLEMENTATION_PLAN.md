# Quickeee — Implementation Plan

## Structure
```text
Quikee_Assignment/
├── README.md
├── docs/
│   ├── PRD.md
│   └── IMPLEMENTATION_PLAN.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── types/store.ts
        ├── data/mockData.ts
        ├── utils/format.ts
        ├── hooks/useStoreState.ts
        ├── components/
        │   ├── ProductListingScreen.tsx
        │   ├── BagScreen.tsx
        │   ├── CouponsScreen.tsx
        │   ├── CheckoutScreen.tsx
        │   └── SuccessScreen.tsx
        ├── App.tsx
        ├── main.tsx
        └── index.css
```

## Verification
- `cd frontend; npm run build` (`tsc -b && vite build`) passes with zero errors.
- Test all 5 screens at `360px` and `1440px` viewports and verify `localStorage` persistence across refresh.
