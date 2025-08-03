# Django Social Media Platform

<p align="center">
  <!-- Optional: Add a project logo or banner here -->
  <!-- <img src="path/to/your/logo.png" alt="Project Logo" width="150"/> -->
  <br>
  A full-featured, responsive social media web application built with Python and Django.
</p>

<p align="center">
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/Python-3.8+-blue.svg" alt="Python 3.8+"></a>
  <a href="https://www.djangoproject.com/"><img src="https://img.shields.io/badge/Django-4.x-green.svg" alt="Django 4.x"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
  <!-- Add more badges as needed: build status, code coverage, etc. -->
  <!-- e.g., <a href="#"><img src="https://img.shields.io/github/workflow/status/akashvim3/Social_Media/CI" alt="Build Status"></a> -->
</p>

---

This project is a modern social media platform where users can sign up, create and customize their profiles, share posts with images, and interact with a community of other users through likes and comments.

**[ Live Demo ](http://your-live-demo-url.com)** *(<- Replace with your actual demo link)*

## 📸 Screenshots

*(Adding screenshots or a GIF of your application is highly recommended to showcase your work!)*

| Home Feed | Explore Page | Profile Page |
| :---: | :---: | :---: |
| *[Image of Home Feed]* | *[Image of Explore Page]* | *[Image of Profile Page]* |

## ✨ Key Features

-   **👤 User Authentication**: Secure user registration, login, and logout system.
-   **🖼️ Customizable Profiles**: Users can set a profile picture, write a bio, and add their location.
-   **✏️ Profile Editing**: Seamless profile updates via an AJAX-powered modal form.
-   **➕ Post Creation**: Easily create and upload new posts with an image and a caption.
-   **❤️ Likes & 💬 Comments**: Engage with posts by liking them and leaving comments.
-   **🌐 Explore Feed**: Discover trending posts and content from all users on a dedicated explore page.
-   **🔍 User Search**: Find and connect with other users on the platform.
-   **📱 Responsive Design**: A clean, mobile-first UI built with Bootstrap 5 ensures a great experience on any device.
-   **⏳ Humanized Timestamps**: Displays post times in a user-friendly format (e.g., "5 minutes ago").

## 🛠️ Tech Stack

| Category      | Technology                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| **Backend**   | [Python](https://www.python.org/), [Django](https://www.djangoproject.com/)                              |
| **Frontend**  | HTML5, CSS3, [Bootstrap 5](https://getbootstrap.com/), JavaScript                                       |
| **Database**  | SQLite 3 (Default), PostgreSQL (Recommended for production)                                            |
| **Image Store** | [Pillow](https://python-pillow.org/) for image processing, stored in the `media` directory.            |
| **Server**    | Django Development Server                                                                              |

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Python 3.8+
-   `pip` (Python package installer)
-   `git` (Version control)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/akashvim3/Social_Media.git
    cd Social_Media
    ```

2.  **Create and activate a virtual environment:**
    This isolates the project's dependencies from your system's Python installation.

    -   On Windows:
        ```sh
        python -m venv venv
        .\venv\Scripts\activate
        ```
    -   On macOS/Linux:
        ```sh
        python3 -m venv venv
        source venv/bin/activate
        ```

3.  **Install dependencies:**
    All required packages should be listed in `requirements.txt`.
    ```sh
    pip install -r requirements.txt
    ```
    *(If `requirements.txt` does not exist, you can create one after installing packages manually: `pip freeze > requirements.txt`)*

4.  **Apply database migrations:**
    This creates the necessary database tables based on your models.
    ```sh
    python manage.py migrate
    ```

5.  **Create a superuser:**
    This account will have access to the Django admin panel.
    ```sh
    python manage.py createsuperuser
    ```
    Follow the prompts to create your admin account.

6.  **Run the development server:**
    ```sh
    python manage.py runserver
    ```

7.  **Access the application:**
    Open your web browser and navigate to `http://127.0.0.1:8000`. You can log in with your superuser credentials or register a new account.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📜 License

This project is distributed under the MIT License. See `LICENSE` for more information.

Copyright (c) 2025 Akash Vimal

---

<p align="center">
  Made with ❤️ and Python
</p>