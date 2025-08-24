// ===== SISTEMA DE GESTIÓN DE DESCARGAS PROFESIONAL =====

class DownloadManager {
    constructor() {
        this.downloads = {
            'manual-usuario': {
                name: 'Manual de Usuario - Panadería Antonella',
                filename: 'Manual_Usuario_Antonella_v2.1.pdf',
                size: '2.8 MB',
                version: 'v2.1.0',
                date: '15/01/2024',
                description: 'Guía completa para usuarios del sistema Antonella',
                icon: 'fas fa-user-circle',
                category: 'Usuario'
            },
            'manual-tecnico': {
                name: 'Manual Técnico - Panadería Antonella',
                filename: 'Manual_Tecnico_Antonella_v2.1.pdf',
                size: '4.2 MB',
                version: 'v2.1.0',
                date: '15/01/2024',
                description: 'Documentación técnica completa del sistema',
                icon: 'fas fa-cogs',
                category: 'Técnico'
            },
            'manual-instalacion': {
                name: 'Manual de Instalación - Panadería Antonella',
                filename: 'Manual_Instalacion_Antonella_v2.1.pdf',
                size: '1.9 MB',
                version: 'v2.1.0',
                date: '15/01/2024',
                description: 'Guía paso a paso para la instalación',
                icon: 'fas fa-download',
                category: 'Instalación'
            },
            'guia-rapida': {
                name: 'Guía Rápida - Panadería Antonella',
                filename: 'Guia_Rapida_Antonella_v2.1.pdf',
                size: '1.2 MB',
                version: 'v2.1.0',
                date: '15/01/2024',
                description: 'Referencia rápida de comandos y funciones',
                icon: 'fas fa-bolt',
                category: 'Referencia'
            }
        };
        
        this.init();
    }

    init() {
        this.setupDownloadButtons();
        this.setupDownloadProgress();
        this.setupDownloadHistory();
    }

    setupDownloadButtons() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.download-btn')) {
                e.preventDefault();
                const button = e.target.closest('.download-btn');
                const downloadId = button.dataset.download;
                this.startDownload(downloadId, button);
            }
        });
    }

    setupDownloadProgress() {
        // Crear contenedor de progreso
        const progressContainer = document.createElement('div');
        progressContainer.id = 'download-progress-container';
        progressContainer.className = 'download-progress-container';
        progressContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 350px;
        `;
        document.body.appendChild(progressContainer);
    }

    setupDownloadHistory() {
        // Inicializar historial de descargas
        if (!localStorage.getItem('downloadHistory')) {
            localStorage.setItem('downloadHistory', JSON.stringify([]));
        }
    }

    async startDownload(downloadId, button) {
        const downloadInfo = this.downloads[downloadId];
        if (!downloadInfo) {
            this.showNotification('Error: Documento no encontrado', 'error');
            return;
        }

        // Mostrar progreso
        const progressId = this.showDownloadProgress(downloadInfo);
        
        try {
            // Simular descarga
            await this.simulateDownload(progressId);
            
            // Crear y descargar el PDF
            await this.generateAndDownloadPDF(downloadInfo);
            
            // Actualizar historial
            this.updateDownloadHistory(downloadInfo);
            
            // Mostrar notificación de éxito
            this.showNotification(`¡${downloadInfo.name} descargado exitosamente!`, 'success');
            
            // Actualizar botón
            this.updateDownloadButton(button, true);
            
        } catch (error) {
            console.error('Error en descarga:', error);
            this.showNotification('Error: Problema con la descarga', 'error');
        } finally {
            this.hideDownloadProgress(progressId);
        }
    }

    showDownloadProgress(downloadInfo) {
        const progressId = 'progress-' + Date.now();
        const progressHTML = `
            <div id="${progressId}" class="download-progress-card">
                <div class="progress-header">
                    <i class="${downloadInfo.icon}"></i>
                    <span>${downloadInfo.name}</span>
                    <button class="progress-close" onclick="downloadManager.hideDownloadProgress('${progressId}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar">
                        <div class="progress-fill"></div>
                    </div>
                    <span class="progress-text">0%</span>
                </div>
                <div class="progress-info">
                    <span>${downloadInfo.size}</span>
                    <span>${downloadInfo.version}</span>
                </div>
            </div>
        `;
        
        document.getElementById('download-progress-container').insertAdjacentHTML('beforeend', progressHTML);
        return progressId;
    }

    hideDownloadProgress(progressId) {
        const progressElement = document.getElementById(progressId);
        if (progressElement) {
            progressElement.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                progressElement.remove();
            }, 300);
        }
    }

    async simulateDownload(progressId) {
        return new Promise((resolve) => {
            let progress = 0;
            const progressFill = document.querySelector(`#${progressId} .progress-fill`);
            const progressText = document.querySelector(`#${progressId} .progress-text`);
            
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(resolve, 500);
                }
                
                progressFill.style.width = progress + '%';
                progressText.textContent = Math.round(progress) + '%';
            }, 200);
        });
    }

    async generateAndDownloadPDF(downloadInfo) {
        try {
            // Intentar usar jsPDF si está disponible
            if (typeof window.jsPDF !== 'undefined') {
                await this.generatePDFWithJsPDF(downloadInfo);
                return;
            }
            
            // Fallback: crear un archivo de texto
            await this.generateTextFile(downloadInfo);
            
        } catch (error) {
            console.error('Error generando documento:', error);
            // Fallback final: archivo de texto
            await this.generateTextFile(downloadInfo);
        }
    }

    async generatePDFWithJsPDF(downloadInfo) {
        try {
            const { jsPDF } = window.jsPDF;
            const doc = new jsPDF();
            
            // Configurar fuente y colores
            doc.setFont('helvetica');
            doc.setFontSize(20);
            doc.setTextColor(44, 44, 44);
            
            // Título
            doc.text(downloadInfo.name, 20, 30);
            
            // Información del documento
            doc.setFontSize(12);
            doc.text(`Versión: ${downloadInfo.version}`, 20, 50);
            doc.text(`Tamaño: ${downloadInfo.size}`, 20, 60);
            doc.text(`Fecha: ${downloadInfo.date}`, 20, 70);
            doc.text(`Categoría: ${downloadInfo.category}`, 20, 80);
            
            // Descripción
            doc.setFontSize(10);
            const splitDescription = doc.splitTextToSize(downloadInfo.description, 170);
            doc.text(splitDescription, 20, 100);
            
            // Marca de agua
            doc.setFontSize(8);
            doc.setTextColor(128, 128, 128);
            doc.text('Sistema de Gestión Panadería Antonella', 20, 280);
            doc.text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, 20, 285);
            
            // Guardar el PDF
            doc.save(downloadInfo.filename);
            
        } catch (error) {
            console.error('Error con jsPDF:', error);
            throw error;
        }
    }

    async generateTextFile(downloadInfo) {
        const content = this.generateTextContent(downloadInfo);
        const blob = new Blob([content], { type: 'text/plain; charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = downloadInfo.filename.replace('.pdf', '.txt');
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        
        setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 100);
    }

    generateTextContent(downloadInfo) {
        return `
${downloadInfo.name}
===========================================

Información del Documento:
- Versión: ${downloadInfo.version}
- Tamaño: ${downloadInfo.size}
- Fecha: ${downloadInfo.date}
- Categoría: ${downloadInfo.category}

Descripción:
${downloadInfo.description}

Este es un documento de ejemplo generado por el sistema de descargas
profesional de Panadería Antonella.

Para obtener el documento completo, contacta al equipo de desarrollo.

---
Generado el: ${new Date().toLocaleString()}
Sistema: Panadería Antonella v2.1.0
        `;
    }

    updateDownloadHistory(downloadInfo) {
        const history = JSON.parse(localStorage.getItem('downloadHistory') || '[]');
        const downloadRecord = {
            ...downloadInfo,
            downloadedAt: new Date().toISOString(),
            id: Date.now()
        };
        
        history.unshift(downloadRecord);
        
        // Mantener solo los últimos 10 descargas
        if (history.length > 10) {
            history.splice(10);
        }
        
        localStorage.setItem('downloadHistory', JSON.stringify(history));
    }

    updateDownloadButton(button, downloaded = false) {
        if (downloaded) {
            button.innerHTML = '<i class="fas fa-check"></i> Descargado';
            button.classList.add('downloaded');
            button.disabled = true;
            
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-download"></i> Descargar';
                button.classList.remove('downloaded');
                button.disabled = false;
            }, 3000);
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--neumorph-bg);
            box-shadow: var(--shadow-neumorph);
            border-radius: 31px;
            padding: 1rem 2rem;
            z-index: 10001;
            animation: slideInDown 0.3s ease-out;
            border: none;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutUp 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 4000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getDownloadHistory() {
        return JSON.parse(localStorage.getItem('downloadHistory') || '[]');
    }

    clearDownloadHistory() {
        localStorage.removeItem('downloadHistory');
        this.showNotification('Historial de descargas limpiado', 'success');
    }
}

// Inicializar el gestor de descargas
const downloadManager = new DownloadManager();

// Agregar estilos CSS para las animaciones
const downloadStyles = document.createElement('style');
downloadStyles.textContent = `
    .download-progress-card {
        background: var(--neumorph-bg);
        box-shadow: var(--shadow-neumorph);
        border-radius: 31px;
        padding: 1.5rem;
        margin-bottom: 1rem;
        animation: slideInRight 0.3s ease-out;
        border: none;
    }

    .progress-header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 1rem;
        font-weight: 600;
        color: var(--color-secondary);
    }

    .progress-header i {
        color: var(--color-primary);
        font-size: 1.2rem;
    }

    .progress-close {
        background: none;
        border: none;
        color: var(--color-gray);
        cursor: pointer;
        margin-left: auto;
        padding: 0.25rem;
        border-radius: 50%;
        transition: var(--transition-normal);
    }

    .progress-close:hover {
        background: var(--neumorph-bg);
        box-shadow: var(--shadow-neumorph-small);
        color: var(--color-secondary);
    }

    .progress-bar-container {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 0.75rem;
    }

    .progress-bar {
        flex: 1;
        height: 8px;
        background: var(--neumorph-bg);
        box-shadow: var(--shadow-neumorph-inset);
        border-radius: 31px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: var(--color-primary);
        border-radius: 31px;
        transition: width 0.3s ease;
        width: 0%;
    }

    .progress-text {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--color-primary);
        min-width: 40px;
    }

    .progress-info {
        display: flex;
        justify-content: space-between;
        font-size: 0.8rem;
        color: var(--color-gray);
    }

    .download-btn {
        transition: var(--transition-normal);
    }

    .download-btn.downloaded {
        background: var(--color-primary);
        color: var(--color-white);
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--color-secondary);
    }

    .notification-content i {
        color: var(--color-primary);
    }

    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    @keyframes slideInDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideOutUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(downloadStyles);

// Exportar para uso global
window.downloadManager = downloadManager;
