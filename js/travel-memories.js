"use strict";

// ==========================================
// EXPLOREWORLD - TRAVEL MEMORIES
// VERSION 2.2 - STORAGE INTEGRATION
// ==========================================

const STORAGE_KEY = "exploreWorldMemories";

const DB_NAME = "ExploreWorldDB";
const DB_VERSION = 1;
const PHOTO_STORE = "memoryPhotos";

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

// ==========================================
// INDEXEDDB
// ==========================================

function openMemoriesDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            DB_NAME,
            DB_VERSION
        );

        request.onupgradeneeded = () => {

            const db = request.result;

            if (!db.objectStoreNames.contains(PHOTO_STORE)) {
                db.createObjectStore(PHOTO_STORE);
            }
        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}


// ==========================================
// PHOTO DATABASE OPERATIONS
// ==========================================

async function runPhotoTransaction(mode, operation) {

    const db = await openMemoriesDatabase();

    try {

        return await new Promise((resolve, reject) => {

            const transaction = db.transaction(
                PHOTO_STORE,
                mode
            );

            const store =
                transaction.objectStore(PHOTO_STORE);

            const request = operation(store);

            transaction.oncomplete = () => {
                resolve(request.result);
            };

            transaction.onerror = () => {
                reject(
                    transaction.error ||
                    new Error("Photo transaction failed")
                );
            };

            transaction.onabort = () => {
                reject(
                    transaction.error ||
                    new Error("Photo transaction aborted")
                );
            };
        });

    } finally {

        db.close();
    }
}


function saveMemoryPhoto(memoryId, file) {

    return runPhotoTransaction(
        "readwrite",
        store => store.put(file, memoryId)
    );
}


async function getMemoryPhoto(memoryId) {

    const photo = await runPhotoTransaction(
        "readonly",
        store => store.get(memoryId)
    );

    return photo instanceof Blob ? photo : null;
}


function deleteMemoryPhoto(memoryId) {

    return runPhotoTransaction(
        "readwrite",
        store => store.delete(memoryId)
    );
}


// ==========================================
// MEMORY DATA
// ==========================================

let memories = [];

let currentPhotoURL = null;

let isSavingMemory = false;

const memoryForm =
    document.querySelector("#memoryForm");

const memoriesContainer =
    document.querySelector("#memoriesContainer");

const photoInput =
    document.querySelector("#memoryPhoto");

const photoPreview =
    document.querySelector("#memoryPhotoPreview");


// ==========================================
// MEMORY VALIDATION
// ==========================================

function isValidMemory(memory) {

    return (
        memory !== null &&
        typeof memory === "object" &&
        !Array.isArray(memory) &&
        typeof memory.id === "string" &&
        memory.id.trim() !== "" &&
        typeof memory.city === "string" &&
        typeof memory.date === "string" &&
        typeof memory.story === "string"
    );
}


function isValidMemoryPhoto(file) {

    return (
        file instanceof Blob &&
        file.type.startsWith("image/") &&
        file.size > 0 &&
        file.size <= MAX_PHOTO_SIZE
    );
}


// ==========================================
// LOAD MEMORIES
// ==========================================

function loadMemories() {

    return ExploreWorldStorage
        .readArray(STORAGE_KEY)
        .filter(isValidMemory);
}


// ==========================================
// SAVE MEMORIES
// ==========================================

function saveMemories(updatedMemories) {

    const saved = ExploreWorldStorage.writeJSON(
        STORAGE_KEY,
        updatedMemories
    );

    if (!saved) {

        console.warn(
            "[ExploreWorld Memories] Save failed."
        );

        return false;
    }

    memories = updatedMemories;

    return true;
}


// ==========================================
// CLEAR PHOTO PREVIEW
// ==========================================

function clearPhotoPreview() {

    if (currentPhotoURL) {

        URL.revokeObjectURL(currentPhotoURL);

        currentPhotoURL = null;
    }

    if (photoPreview) {

        photoPreview.replaceChildren();

        photoPreview.hidden = true;
    }
}


// ==========================================
// PHOTO PREVIEW
// ==========================================

function initializePhotoPreview() {

    if (!photoInput || !photoPreview) {
        return;
    }

    photoInput.addEventListener("change", () => {

        clearPhotoPreview();

        const file = photoInput.files[0];

        if (!file) {
            return;
        }

        if (!isValidMemoryPhoto(file)) {

            alert(
                "Please select a valid image under 5 MB."
            );

            photoInput.value = "";

            return;
        }

        currentPhotoURL = URL.createObjectURL(file);

        const image = document.createElement("img");

        image.src = currentPhotoURL;

        image.alt = "Travel photo preview";

        photoPreview.appendChild(image);

        photoPreview.hidden = false;
    });
}


// ==========================================
// RENDER MEMORIES
// ==========================================

function renderMemories() {

    if (!memoriesContainer) {
        return;
    }

    memoriesContainer.replaceChildren();


    // EMPTY STATE

    if (memories.length === 0) {

        const emptyState =
            document.createElement("div");

        emptyState.classList.add("memories-empty");

        const title = document.createElement("h3");

        title.textContent =
            "Your adventure starts here";

        const description =
            document.createElement("p");

        description.textContent =
            "No travel memories yet. Create your first memory to start your collection!";

        emptyState.append(title, description);

        memoriesContainer.appendChild(emptyState);

        return;
    }


    // MEMORY CARDS

    memories.forEach((memory) => {

        const memoryCard =
            document.createElement("article");

        memoryCard.classList.add("memory-card");

        const memoryTitle =
            document.createElement("h2");

        memoryTitle.textContent = memory.city;

        const memoryDate =
            document.createElement("p");

        memoryDate.textContent = memory.date;

        const memoryStory =
            document.createElement("p");

        memoryStory.textContent = memory.story;

        memoryCard.append(
            memoryTitle,
            memoryDate,
            memoryStory
        );

        memoriesContainer.appendChild(memoryCard);


        // LOAD PHOTO

        getMemoryPhoto(memory.id)

            .then((file) => {

                if (
                    !file ||
                    !memoryCard.isConnected ||
                    !isValidMemoryPhoto(file)
                ) {
                    return;
                }

                const photoURL =
                    URL.createObjectURL(file);

                const image =
                    document.createElement("img");

                image.alt =
                    `Travel memory photo: ${memory.city}`;

                image.classList.add("memory-photo");

                image.addEventListener("load", () => {

                    URL.revokeObjectURL(photoURL);

                }, { once: true });

                image.addEventListener("error", () => {

                    URL.revokeObjectURL(photoURL);

                    image.remove();

                }, { once: true });

                image.src = photoURL;

                memoryCard.insertBefore(
                    image,
                    memoryTitle
                );
            })

            .catch(() => {

                console.warn(
                    "[ExploreWorld Memories] Photo loading failed."
                );
            });
    });
}


// ==========================================
// CREATE NEW MEMORY
// ==========================================

function initializeMemoryForm() {

    if (!memoryForm) {
        return;
    }

    memoryForm.addEventListener(
        "submit",
        async (event) => {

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

            if (
                !cityInput ||
                !dateInput ||
                !storyInput
            ) {
                return;
            }

            const city = cityInput.value.trim();

            const date = dateInput.value;

            const story = storyInput.value.trim();

            if (!city || !date || !story) {
                return;
            }

            const selectedPhoto =
                photoInput?.files[0] || null;

            if (
                selectedPhoto &&
                !isValidMemoryPhoto(selectedPhoto)
            ) {

                alert(
                    "Please select a valid image under 5 MB."
                );

                return;
            }

            const saveButton =
                memoryForm.querySelector(
                    'button[type="submit"]'
                );

            const originalButtonText =
                saveButton?.textContent;

            let newMemory = null;

            let photoSaved = false;

            let memorySaved = false;

            isSavingMemory = true;

            if (saveButton) {

                saveButton.disabled = true;

                saveButton.textContent = "Saving...";
            }

            try {

                newMemory = {
                    id: crypto.randomUUID(),
                    city,
                    date,
                    story
                };


                // SAVE PHOTO

                if (selectedPhoto) {

                    await saveMemoryPhoto(
                        newMemory.id,
                        selectedPhoto
                    );

                    photoSaved = true;
                }


                // SAVE MEMORY

                const updatedMemories = [
                    ...memories,
                    newMemory
                ];

                if (!saveMemories(updatedMemories)) {

                    throw new Error(
                        "Memory storage failed"
                    );
                }

                memorySaved = true;

                renderMemories();

                memoryForm.reset();

                clearPhotoPreview();

                console.log(
                    "[ExploreWorld Memories] Memory saved."
                );

            } catch (error) {


                // CLEAN UP UNSAVED PHOTO

                if (
                    photoSaved &&
                    !memorySaved &&
                    newMemory
                ) {

                    try {

                        await deleteMemoryPhoto(
                            newMemory.id
                        );

                    } catch {

                        console.warn(
                            "[ExploreWorld Memories] Photo cleanup failed."
                        );
                    }
                }

                console.warn(
                    "[ExploreWorld Memories] Operation failed."
                );

                alert(
                    memorySaved
                        ? "Memory saved, but the display could not be updated. Please reload the page."
                        : "Could not save your memory. Please try again."
                );

            } finally {

                isSavingMemory = false;

                if (saveButton) {

                    saveButton.disabled = false;

                    saveButton.textContent =
                        originalButtonText;
                }
            }
        }
    );
}


// ==========================================
// INITIALIZE TRAVEL MEMORIES
// ==========================================

memories = loadMemories();

initializeMemoryForm();

initializePhotoPreview();

renderMemories();

console.log(
    "ExploreWorld Travel Memories 2.2 initialized!"
);