# Pose Perfect – AI Scene-Aware Pose Guide 📸🧠

**Turn any place into a perfect photoshoot.**  
Pose Perfect is a premium, production-level AI photography assistant that understands your environment and guides you into the most stylish, Instagram-ready poses in real-time.

---

## 🚀 Key Features

*   **🧠 Real Scene Analysis**: Uses **MobileNet V2** to classify your background (Nature, Street, Indoor, Outdoor) with a 60% confidence threshold.
*   **✨ Scene-Aware Vibe Derivation**: Intelligent logic that understands the "vibe" (Calm, Busy, Minimal) of your environment to suggest the perfect poses.
*   **📐 Live Pose Coaching**: Powered by **MoveNet**, providing real-time feedback on your posture, head tilt, and leg positioning.
*   **📸 Auto Perfect Shot**: Automatically triggers a 3-second countdown and captures once you match a pose with **>85% similarity**.
*   **📊 Advanced Score System**: Get a detailed breakdown of your pose accuracy (Total Score, Head Score, Hands Score, and Legs Score).
*   **🖼️ Your Best Shots Gallery**: Review your session's highlights in a high-end, glassmorphism-styled gallery with persistent session storage.
*   **💎 Premium Camera UI**: An edge-to-edge interface inspired by iPhone and Instagram, featuring smooth animations and micro-interactions.

---

## 🏗️ System Architecture

```mermaid
graph TD
    A[User Video Feed] --> B{AI Hub}
    
    B -->|MobileNet V2| C[Environment Analysis]
    C --> D[Identify Scene: Nature/Street/Indoor]
    D --> E[Derive Vibe: Calm/Busy/Minimal]
    
    B -->|MoveNet| F[Pose Detection]
    F --> G[Segment Keypoints: Head/Hands/Legs]
    
    E & G --> H[Logic Engine]
    H -->|Similarity > 85%| I[Auto Capture Sequence]
    H -->|Feedback Flow| J[Live Coaching Display]
    
    I --> K[Score Card & Post-Analysis]
    K --> L[Your Best Shots Gallery]
```

---

## 🛠️ Technology Stack

*   **Frontend**: React + Vite + TypeScript
*   **Styling**: Tailwind CSS + Framer Motion
*   **AI/ML**: 
    *   `@tensorflow-models/mobilenet` (Scene Classification)
    *   `@tensorflow-models/pose-detection` (MoveNet Lightning)
*   **Icons**: Lucide React
*   **Toast System**: Sonner

---

## 🚦 Getting Started

1.  **Clone the Repo**:
    ```bash
    git clone https://github.com/Harikrishnan3020/pose-perfect.git
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Allow Camera Access**: When prompted, allow camera permissions to enable the real-time AI logic.

---

## 📸 Usage Tips

*   **Full Body Only**: For best results, ensure your entire body (head to toe) is visible in the frame.
*   **Lighting**: Good lighting improves detection accuracy and your final photo quality.
*   **Auto-Mode**: Let the AI select the scene for you, or manually override using the selection pills above the capture button.

---

**Developed with ❤️ by Pose Perfect AI Team**
