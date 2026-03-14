User Management App (React Native)

A React Native app for managing users using a remote API (DummyJSON). 
It supports logging in, viewing a paginated list of users, and adding or editing users locally. 
All changes are persisted on the device using Redux.

---

Features

- Login
  - Only works with pre-existing users from DummyJSON.
- User List
  - Displays users with infinite scroll.
  - Tap a user to see details.
- User Details
  - Shows profile information.
  - Can navigate to edit user form.
- Add / Edit User
  - Create new users locally or edit existing ones.
  - Pick a local avatar image.
  - Changes to newly created users are saved locally only; existing users can also be updated on DummyJSON where possible.
- State Management
  - Redux Toolkit + redux-persist for local storage.
- Networking
  - Axios is used for API requests.

---

Login Info

Since DummyJSON only allows login for users that already exist:

- Username: emilys
- Password: emilyspass

⚠️ Important: Any new users created in this app exist only locally and cannot log in through DummyJSON. 
Only users that already exist on DummyJSON can be updated on the server; newly created local users cannot be updated remotely.

---

How the App Works

1. Login Screen
   - Authenticates using DummyJSON’s /auth/login.
   - Only existing users can log in.

2. Users List
   - Shows paginated users from /users.
   - Scroll down to load more.
   - Tap a user to see details.
   - Tap + Add to create a new user locally.

3. User Details
   - Displays user info.
   - Option to edit user.

4. Add / Edit User
   - Form with basic validation.
   - Pick an avatar from the device.
   - Changes are saved in Redux + AsyncStorage.
   - API may not reflect changes for newly created users; local data persists.

---

Technical Details

- API Base: https://dummyjson.com
- Local storage: redux-persist (AsyncStorage)
- User model: maps API fields to local fields (firstName → first_name, image → avatar)
- Handles API limitations by keeping all updates local when the API cannot persist them.