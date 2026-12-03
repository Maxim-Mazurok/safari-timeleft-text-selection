# Timeleft Text Selection for Safari

Select and copy text in Timeleft chats and on other pages at `app.timeleft.com`. The extension restores text selection where the web app disables it.

## Try it in Safari

1. Download the ZIP from [GitHub Releases](https://github.com/Maxim-Mazurok/safari-timeleft-text-selection/releases/latest), or clone this repository and use the `extension/` folder.
2. In **Safari → Settings → Advanced**, turn on **Show features for web developers**.
3. In **Safari → Settings → Developer**, choose **Add Temporary Extension** and select the ZIP or the `extension/` folder.
4. Enable **Timeleft Text Selection**, allow access to `app.timeleft.com`, and reload any open Timeleft tab.

Safari removes temporary extensions when you quit the browser or after 24 hours. [Apple's installation guide](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)

## Build the macOS app

1. Open `Timeleft Text Selection.xcodeproj` in Xcode 27.2 or later. The app targets macOS 27.2 or later.
2. Under **Signing & Capabilities**, select your Apple development team for both targets. Set a unique bundle identifier for the app and append `.Extension` to it for the extension target.
3. Build and run the **Timeleft Text Selection** scheme, then enable the extension in Safari and allow it to run on `app.timeleft.com`.

## Site access

The extension runs only on `https://app.timeleft.com/`. It uses no storage, analytics, background process, or network requests of its own.
