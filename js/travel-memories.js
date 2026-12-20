"use strict";

// ==========================================
// EXPLOREWORLD - TRAVEL MEMORIES
// CHAPTER 16 - VERSION 2.1
// ==========================================

console.log("Travel Memories initialized!");

// ==========================================
// MEMORY DATA
// ==========================================

const STORAGE_KEY = "exploreWorldMemories";

const DB_NAME = "ExploreWorldDB";
const DB_VERSION = 1;

// ==========================================
// INDEXEDDB - OPEN DATABASE
// ==========================================

function openMemoriesDatabase() {

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {

        const db = request.result;

        if (!db.objectStoreNames.contains("memoryPhotos")) {
            db.createObjectStore("memoryPhotos");
        }

    };

    request.onsuccess = () => {

        const db = request.result;

        console.log("IndexedDB opened successfully!");
        console.log("Database:", db.name);

        db.close();

    };

    request.onerror = () => {

        console.error("IndexedDB error:", request.error);

    };

}

function saveMemoryPhoto(memoryId, file) {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains("memoryPhotos")) {
                db.createObjectStore("memoryPhotos");
            }
        };

        request.onerror = () => {
            reject(request.error);
        };

        request.onsuccess = () => {

            const db = request.result;

            let transaction;

            try {
                transaction = db.transaction(
                    "memoryPhotos",
                    "readwrite"
                );

                const store =
                    transaction.objectStore("memoryPhotos");

                store.put(file, memoryId);

            } catch (error) {
                db.close();
                reject(error);
                return;
            }

            transaction.oncomplete = () => {
                db.close();
                resolve();
            };

            transaction.onerror = () => {
                const error = transaction.error;
                db.close();
                reject(error);
            };

            transaction.onabort = () => {
                const error = transaction.error;
                db.close();
                reject(error || new Error("Photo save aborted"));
            };
        };
    });
}

function getMemoryPhoto(memoryId) {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {
            reject(request.error);
        };

        request.onsuccess = () => {

            const db = request.result;

            let transaction;

            try {
                transaction = db.transaction(
                    "memoryPhotos",
                    "readonly"
                );

                const store =
                    transaction.objectStore("memoryPhotos");

                const photoRequest = store.get(memoryId);

                photoRequest.onsuccess = () => {
                    resolve(photoRequest.result || null);
                };

                photoRequest.onerror = () => {
                    reject(photoRequest.error);
                };

                transaction.oncomplete = () => {
                    db.close();
                };

                transaction.onabort = () => {
                    db.close();
                    reject(
                        transaction.error ||
                        new Error("Photo read aborted")
                    );
                };

            } catch (error) {
                db.close();
                reject(error);
            }
        };
    });
}

function deleteMemoryPhoto(memoryId) {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {
            reject(request.error);
        };

        request.onsuccess = () => {

            const db = request.result;

            let transaction;

            try {

                transaction = db.transaction(
                    "memoryPhotos",
                    "readwrite"
                );

                const store =
                    transaction.objectStore("memoryPhotos");

                store.delete(memoryId);

            } catch (error) {
                db.close();
                reject(error);
                return;
            }

            transaction.oncomplete = () => {
                db.close();
                resolve();
            };

            transaction.onerror = () => {
                const error = transaction.error;
                db.close();
                reject(error);
            };

            transaction.onabort = () => {
                const error = transaction.error;
                db.close();
                reject(
                    error || new Error("Photo deletion aborted")
                );
            };
        };
    });
}

let memories = [];

const memoryForm = document.querySelector("#memoryForm");

const memoriesContainer =
    document.querySelector("#memoriesContainer");

// ==========================================
// PHOTO PREVIEW ELEMENTS
// ==========================================

const photoInput =
    document.querySelector("#memoryPhoto");

const photoPreview =
    document.querySelector("#memoryPhotoPreview");

let currentPhotoURL = null;

let isSavingMemory = false;

// ==========================================
// PHOTO PREVIEW
// ==========================================

function initializePhotoPreview() {

    if (!photoInput || !photoPreview) {
        console.error("Photo preview elements not found!");
        return;
    }

    photoInput.addEventListener("change", () => {

        const file = photoInput.files[0];

        // Remove the previous preview URL

        if (currentPhotoURL) {
            URL.revokeObjectURL(currentPhotoURL);
            currentPhotoURL = null;
        }

        photoPreview.replaceChildren();
        photoPreview.hidden = true;

        if (!file) {
            return;
        }

        // Only allow image files

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            photoInput.value = "";
            return;
        }

        // Limit image size to 5 MB

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5 MB.");
            photoInput.value = "";
            return;
        }

        // Create temporary photo URL

        currentPhotoURL = URL.createObjectURL(file);

        const image = document.createElement("img");

        image.src = currentPhotoURL;
        image.alt = "Travel photo preview";

        photoPreview.appendChild(image);

        photoPreview.hidden = false;

    });
}


// ==========================================
// LOAD MEMORIES
// ==========================================

function loadMemories() {

    try {

        const savedMemories =
            localStorage.getItem(STORAGE_KEY);

        if (!savedMemories) {
            return [];
        }

        const parsedMemories = JSON.parse(savedMemories);

        if (!Array.isArray(parsedMemories)) {
            return [];
        }

        return parsedMemories.filter((memory) => {
            return (
                memory !== null &&
                typeof memory === "object" &&
                typeof memory.id === "string" &&
                typeof memory.city === "string" &&
                typeof memory.date === "string" &&
                typeof memory.story === "string"
            );
        });

    } catch (error) {

        console.error("Failed to load memories:", error);

        return [];
    }
}


// ==========================================
// SAVE MEMORIES
// ==========================================

function saveMemories() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(memories)
        );

        return true;

    } catch (error) {

        console.error("Failed to save memories:", error);

        return false;
    }
}


// ==========================================
// RENDER MEMORIES
// ==========================================

function renderMemories() {

    if (!memoriesContainer) {
        console.error("Memories container not found!");
        return;
    }

    memoriesContainer.replaceChildren();

    // ======================================
    // EMPTY STATE
    // ======================================

    if (memories.length === 0) {

        const emptyState = document.createElement("div");
        emptyState.classList.add("memories-empty");

        const title = document.createElement("h3");
        title.textContent = "Your adventure starts here";

        const description = document.createElement("p");
        description.textContent =
            "No travel memories yet. Create your first memory to start your collection!";

        emptyState.appendChild(title);
        emptyState.appendChild(description);

        memoriesContainer.appendChild(emptyState);

        return;
    }

    // ======================================
    // MEMORY CARDS
    // ======================================

    memories.forEach((memory) => {

        const memoryCard = document.createElement("article");
        memoryCard.classList.add("memory-card");

        const memoryTitle = document.createElement("h2");
        memoryTitle.textContent = memory.city;

        const memoryDate = document.createElement("p");
        memoryDate.textContent = memory.date;

        const memoryStory = document.createElement("p");
        memoryStory.textContent = memory.story;

        memoryCard.appendChild(memoryTitle);
        memoryCard.appendChild(memoryDate);
        memoryCard.appendChild(memoryStory);

        memoriesContainer.appendChild(memoryCard);

        getMemoryPhoto(memory.id)
            .then((file) => {

                if (!file) {
                    return;
                }

                if (!memoryCard.isConnected) {
                    return;
                }

                const photoURL = URL.createObjectURL(file);

                const image = document.createElement("img");

                image.src = photoURL;
                image.alt = `Travel memory photo: ${memory.city}`;
                image.classList.add("memory-photo");

                image.addEventListener("load", () => {
                    URL.revokeObjectURL(photoURL);
                }, { once: true });

                image.addEventListener("error", () => {
                    URL.revokeObjectURL(photoURL);
                    image.remove();
                }, { once: true });

                memoryCard.insertBefore(image, memoryTitle);

            })
            .catch((error) => {

                console.error(
                    "Failed to load memory photo:",
                    error
                );

            });

    });
}


// ==========================================
// CREATE NEW MEMORY
// ==========================================

function initializeMemoryForm() {

    if (!memoryForm) {
        console.error("Memory form not found!");
        return;
    }

    memoryForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (isSavingMemory) {
            return;
        }
        const cityInput =
            document.querySelector("#memoryCity");

        const dateInput =
            document.querySelector("#memoryDate");

        const storyInput =
            document.querySelector("#memoryStory");

        if (!cityInput || !dateInput || !storyInput) {
            console.error("Memory form fields not found!");
            return;
        }

        const city = cityInput.value.trim();
        const date = dateInput.value;
        const story = storyInput.value.trim();

        if (!city || !date || !story) {
            return;
        }

        const newMemory = {
            id: crypto.randomUUID(),
            city: city,
            date: date,
            story: story
        };

        const selectedPhoto = photoInput?.files[0] || null;

        const saveButton = memoryForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = saveButton?.textContent;

        isSavingMemory = true;

        if (saveButton) {
            saveButton.disabled = true;
            saveButton.textContent = "Saving...";
        }

        try {

        } finally {
            isSavingMemory = false;

            if (saveButton) {
                saveButton.disabled = false;
                saveButton.textContent = originalButtonText;
            }
        }

        if (selectedPhoto) {

            if (
                !selectedPhoto.type.startsWith("image/") ||
                selectedPhoto.size > 5 * 1024 * 1024
            ) {
                alert("Please select a valid image under 5 MB.");
                return;
            }

            try {

                await saveMemoryPhoto(newMemory.id, selectedPhoto);

                console.log("Photo saved successfully!");

            } catch (error) {

                console.error("Failed to save photo:", error);

                alert("Could not save the photo. Memory was not created.");

                return;
            }
        }

        memories.push(newMemory);

        const saved = saveMemories();

        if (!saved) {

            memories.pop();

            if (selectedPhoto) {

                try {

                    await deleteMemoryPhoto(newMemory.id);

                    console.log("Unused photo removed from IndexedDB.");

                } catch (error) {

                    console.error(
                        "Failed to clean up unused photo:",
                        error
                    );

                }
            }

            alert("Could not save your memory. Please try again.");

            return;
        }

        renderMemories();

        memoryForm.reset();

        if (currentPhotoURL) {
            URL.revokeObjectURL(currentPhotoURL);
            currentPhotoURL = null;
        }

        if (photoPreview) {
            photoPreview.replaceChildren();
            photoPreview.hidden = true;
        }

        console.log("Memory saved:", newMemory);

});
}


// ==========================================
// INITIALIZE TRAVEL MEMORIES
// ==========================================

memories = loadMemories();

initializeMemoryForm();

initializePhotoPreview();

renderMemories();

openMemoriesDatabase();