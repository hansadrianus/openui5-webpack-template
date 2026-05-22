// UI5 Web Components .NET MVC Integration
// Main application entry point

import '../css/app.css';
import registerUI5Components from '../../src/ui5/register-all';

// Register UI5 Web Components
registerUI5Components();

// Application initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('UI5 Web Components App Initialized');
    
    // Get app element
    const appElement = document.getElementById('app');
    if (!appElement) {
        console.error('App element not found');
        return;
    }

    // Load translations
    loadTranslations();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Load initial data
    loadInitialData();
}

/**
 * Load translations from server
 */
function loadTranslations() {
    const language = navigator.language?.split('-')[0] || 'en';
    
    fetch(`/Home/GetTranslations?language=${language}`)
        .then(response => response.json())
        .then(translations => {
            window.app = window.app || {};
            window.app.translations = translations;
            applyTranslations(translations);
        })
        .catch(error => console.error('Error loading translations:', error));
}

/**
 * Apply translations to UI elements
 */
function applyTranslations(translations) {
    // Find all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[key]) {
            element.textContent = translations[key];
        }
    });
}

/**
 * Initialize event listeners
 */
function initializeEventListeners() {
    // Listen for value changes on UI5 inputs
    document.addEventListener('change', (event) => {
        if (event.target.tagName.startsWith('UI5-')) {
            console.log(`Input changed: ${event.target.id || 'unknown'}`, event.target.value);
        }
    });

    // Listen for button clicks
    document.addEventListener('click', (event) => {
        if (event.target.tagName === 'UI5-BUTTON') {
            console.log(`Button clicked: ${event.target.textContent}`);
        }
    });
}

/**
 * Load initial data from server
 */
function loadInitialData() {
    fetch('/Home/GetItems')
        .then(response => response.json())
        .then(items => {
            console.log('Items loaded:', items);
            window.app = window.app || {};
            window.app.items = items;
        })
        .catch(error => console.error('Error loading items:', error));
}

/**
 * Utility: Show toast notification
 */
window.showToast = function(message, type = 'Information') {
    const toast = document.createElement('ui5-toast');
    toast.textContent = message;
    toast.type = type; // Information, Success, Warning, Error
    document.body.appendChild(toast);
    toast.show();
    setTimeout(() => toast.remove(), 3000);
};

/**
 * Utility: Show confirmation dialog
 */
window.showConfirm = function(message, onConfirm, onCancel) {
    const dialog = document.createElement('ui5-dialog');
    dialog.headerText = 'Confirm';
    dialog.innerHTML = `
        <p>${message}</p>
        <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
            <ui5-button id="cancel-btn" design="Default">Cancel</ui5-button>
            <ui5-button id="confirm-btn" design="Emphasized">Confirm</ui5-button>
        </div>
    `;
    
    document.body.appendChild(dialog);
    dialog.show();
    
    dialog.querySelector('#confirm-btn').addEventListener('click', () => {
        dialog.close();
        dialog.remove();
        if (onConfirm) onConfirm();
    });
    
    dialog.querySelector('#cancel-btn').addEventListener('click', () => {
        dialog.close();
        dialog.remove();
        if (onCancel) onCancel();
    });
};

/**
 * Utility: Make API call with error handling
 */
window.apiCall = async function(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API call failed:', error);
        window.showToast(`Error: ${error.message}`, 'Error');
        throw error;
    }
};

// Export for module usage
export { initializeApp };
