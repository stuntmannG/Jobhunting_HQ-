<<<<<<< HEAD
# Jobhunting HQ

    Create React App starter for job discovery with:
    -  Firebase Auth (email/password) — login/signup
    - Google Programmable Search (CSE) — two engines selectable ( #1 UK&US / #2 ZAR)
    -  Clean UI, light-blue theme, corner image
    -  No database writes — clicking a result opens the job website in a new tab
    

    ## Setup
    1. Create **two** CSEs at https://programmablesearchengine.google.com/ and a Google API key.
    2. Create a Firebase project → enable Email/Password Auth. Copy config to `.env`.
    


    ## Environment
    ```
    REACT_APP_GOOGLE_CSE_KEY=...
    REACT_APP_GOOGLE_CSE_CX=...          # primary
    REACT_APP_GOOGLE_CSE2_CX=...         # secondary
    REACT_APP_FIREBASE_API_KEY=...
    REACT_APP_FIREBASE_AUTH_DOMAIN=...
    REACT_APP_FIREBASE_PROJECT_ID=...
    REACT_APP_FIREBASE_STORAGE_BUCKET=...
    REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
    REACT_APP_FIREBASE_APP_ID=...
    ```

    ## Files
    - `src/pages/Search.jsx` — core search UI.
    - `src/components/Filters.jsx` — remote/level/location + engine toggle.
    - `src/components/JobCard.jsx` — results with.
    - `src/context/AuthContext.jsx` — Firebase Auth provider.
    - `src/lib/cse.js` — CSE fetch helper (switches between two engines).
=======
# Jobhunting_HQ-
React project that uses google API to search differant job boards for availble posts by location off user
>>>>>>> bb1ae26c9fc9872a83cfd92677e9cbedad928c65
