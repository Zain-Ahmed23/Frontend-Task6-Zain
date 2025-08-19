document.addEventListener("DOMContentLoaded", () => {
    // dark-mode
    const themeToggle = document.querySelector(".theme-toggle")
    const body = document.body

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem("theme")
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme) {
        body.classList.toggle("dark", savedTheme === "dark")
    } else {
        body.classList.toggle("dark", systemPrefersDark)
    }

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark")
        localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light")
    })

    // mobile-menu
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
    const navLinks = document.querySelector(".nav-links")

    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active")
        mobileMenuBtn.classList.toggle("active")
        mobileMenuBtn.setAttribute("aria-expanded", navLinks.classList.contains("active"))
    })

    const searchInput = document.querySelector(".search-input")
    const searchContainer = document.querySelector(".search-container")
    const postsContainer = document.querySelector("#posts-container")
    const allPosts = document.querySelectorAll(".post-card")
    let searchTimeout

    function updateCategoryCounts() {
        const categoryLinks = document.querySelectorAll(".category-link")
        const categories = {}

        // count-categories
        allPosts.forEach((post) => {
            const category = post.dataset.category
            categories[category] = (categories[category] || 0) + 1
        })

        // update-counts
        categoryLinks.forEach((link) => {
            const category = link.dataset.category
            const countSpan = link.querySelector(".count")

            if (category === "all") {
                countSpan.textContent = `(${allPosts.length})`
            } else if (categories[category]) {
                countSpan.textContent = `(${categories[category]})`
            } else {
                countSpan.textContent = "(0)"
            }
        })

        console.log("[v0] Category counts updated:", categories)
    }

    // init-counts
    updateCategoryCounts()

    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase()

        // debounce-clear
        clearTimeout(searchTimeout)

        // search-loading
        searchContainer.classList.add("search-loading")

        // debounce
        searchTimeout = setTimeout(() => {
            filterPosts(searchTerm)
            searchContainer.classList.remove("search-loading")
        }, 300)
    })

    function filterPosts(searchTerm) {
        allPosts.forEach((post) => {
            const title = post.querySelector(".post-title").textContent.toLowerCase()
            const excerpt = post.querySelector(".post-excerpt").textContent.toLowerCase()
            const category = post.dataset.category.toLowerCase()

            const matches = title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)

            if (matches || searchTerm === "") {
                post.style.display = "block"
                post.style.animation = "fadeIn 0.3s ease"
            } else {
                post.style.display = "none"
            }
        })

        // update-results
        const visiblePosts = Array.from(allPosts).filter((post) => post.style.display !== "none")
        console.log(`[v0] Search results: ${visiblePosts.length} posts found for "${searchTerm}"`)
    }

    // category-filter
    const categoryLinks = document.querySelectorAll(".category-link")

    categoryLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault()
            const category = link.dataset.category

            // Update active state
            categoryLinks.forEach((l) => l.classList.remove("active"))
            link.classList.add("active")

            // Filter posts
            allPosts.forEach((post) => {
                if (category === "all" || post.dataset.category === category) {
                    post.style.display = "block"
                    post.style.animation = "fadeIn 0.3s ease"
                } else {
                    post.style.display = "none"
                }
            })
        })
    })

    const readMoreBtns = document.querySelectorAll(".read-more-btn")

    readMoreBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const postCard = btn.closest(".post-card")
            const fullContent = postCard.querySelector(".post-content-full")
            const isExpanded = btn.getAttribute("aria-expanded") === "true"

            if (isExpanded) {
                fullContent.classList.remove("expanded")
                btn.textContent = "Read More"
                btn.setAttribute("aria-expanded", "false")
            } else {
                fullContent.classList.add("expanded")
                btn.textContent = "Read Less"
                btn.setAttribute("aria-expanded", "true")
            }
        })
    })

    const images = document.querySelectorAll('img[loading="lazy"]')

    // lazy-images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target

                // Add loading class to parent card
                const postCard = img.closest(".post-card")
                if (postCard) {
                    postCard.classList.add("loading")
                }

                // Remove loading class when image loads
                img.addEventListener("load", () => {
                    if (postCard) {
                        postCard.classList.remove("loading")
                    }
                    console.log("[v0] Image loaded successfully:", img.src)
                })

                img.addEventListener("error", () => {
                    if (postCard) {
                        postCard.classList.remove("loading")
                    }
                    console.log("[v0] Image failed to load, using fallback:", img.src)
                })

                observer.unobserve(img)
            }
        })
    })

    images.forEach((img) => {
        imageObserver.observe(img)
    })

    const criticalImages = [
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=400&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=400&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=entropy&auto=format&q=80",
    ]

    criticalImages.forEach((src) => {
        const link = document.createElement("link")
        link.rel = "preload"
        link.as = "image"
        link.href = src
        document.head.appendChild(link)
    })

    // keyboard
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            // Close mobile menu
            navLinks.classList.remove("active")
            mobileMenuBtn.classList.remove("active")
            mobileMenuBtn.setAttribute("aria-expanded", "false")

            // Clear search
            if (document.activeElement === searchInput) {
                searchInput.value = ""
                filterPosts("")
            }
        }
    })

    // fadein-keyframes
    const style = document.createElement("style")
    style.textContent = `
          @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
          }
      `
    document.head.appendChild(style)

    console.log("[v0] Blog functionality initialized successfully")
})
