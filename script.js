const API_BASE = 'http://127.0.0.1:5005';
let currentFolderId = null;
let expandedFolders = new Set();
let fileToMove = null;
let allFolders = [];
let confirmCallback = null;

async function loadTree() {
    const container = document.getElementById('workspace-content');
    container.innerHTML = '<p style="text-align: center; color: #999;">Carregando...</p>';
    
    try {
        const response = await fetch(`${API_BASE}/folders/`);
        const data = await response.json();
        
        container.innerHTML = '';
        renderTree(data, container, 0);
    } catch (error) {
        console.error('Erro ao carregar árvore:', error);
        container.innerHTML = '<p style="text-align: center; color: #e74c3c;">Erro ao carregar workspace</p>';
    }
}

function renderTree(data, parentElement, level) {
    // Renderizar pastas
    if (data.subfolders && data.subfolders.length > 0) {
        data.subfolders.forEach(folder => {
            const folderItem = createFolderElement(folder, level);
            parentElement.appendChild(folderItem);
        });
    }
    
    // Renderizar arquivos
    if (data.files && data.files.length > 0) {
        data.files.forEach(file => {
            const fileItem = createFileElement(file, level);
            parentElement.appendChild(fileItem);
        });
    }
    
    // Mensagem de pasta vazia
    if ((!data.subfolders || data.subfolders.length === 0) && 
        (!data.files || data.files.length === 0) && level === 0) {
        parentElement.innerHTML = '<p class="empty-folder">Nenhum item no workspace</p>';
    }
}

function createFolderElement(folder, level) {
    const item = document.createElement('div');
    item.className = 'tree-item';
    
    const folderDiv = document.createElement('div');
    folderDiv.className = 'tree-folder';
    folderDiv.innerHTML = `
        <i class="fas fa-caret-right expand-icon" id="expand-${folder.id}"></i>
        <i class="fas fa-folder folder-icon"></i>
        <span class="folder-name">${folder.name}</span>
        <div class="item-actions">
            <button class="action-btn delete-btn" data-folder-id="${folder.id}"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    const childrenContainer = document.createElement('div');
    childrenContainer.className = 'tree-children';
    childrenContainer.id = `children-${folder.id}`;
    
    // Event listener para expandir/contrair
    folderDiv.addEventListener('click', (e) => {
        if (!e.target.closest('.action-btn')) {
            e.stopPropagation();
            toggleFolder(folder.id);
        }
    });
    
    // Event listener para botão de delete
    const deleteBtn = folderDiv.querySelector('.delete-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteFolder(folder.id);
        });
    }
    
    item.appendChild(folderDiv);
    item.appendChild(childrenContainer);
    
    return item;
}

function createFileElement(file, level) {
    const item = document.createElement('div');
    item.className = 'tree-item';
    
    const fileDiv = document.createElement('div');
    fileDiv.className = 'tree-file';
    fileDiv.innerHTML = `
        <i class="fas fa-file-alt"></i>
        <span class="file-name">${file.name}</span>
        <div class="item-actions">
            <button class="action-btn move-btn" data-file-id="${file.id}" data-file-name="${file.name.replace(/"/g, '&quot;')}"><i class="fas fa-arrows-alt"></i></button>
            <button class="action-btn delete-btn" data-file-id="${file.id}"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    // Event listener para abrir o link
    const fileName = fileDiv.querySelector('.file-name');
    fileName.addEventListener('click', (e) => {
        e.stopPropagation();
        window.open(file.url, '_blank');
    });
    
    // Event listener para botão de mover
    const moveBtn = fileDiv.querySelector('.move-btn');
    if (moveBtn) {
        moveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showMoveModal(file.id, file.name);
        });
    }
    
    // Event listener para botão de delete
    const deleteBtn = fileDiv.querySelector('.delete-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteFile(file.id);
        });
    }
    
    item.appendChild(fileDiv);
    return item;
}

async function toggleFolder(folderId) {
    const expandIcon = document.getElementById(`expand-${folderId}`);
    const childrenContainer = document.getElementById(`children-${folderId}`);
    
    if (expandedFolders.has(folderId)) {
        // Colapsar
        expandedFolders.delete(folderId);
        expandIcon.classList.remove('expanded');
        childrenContainer.classList.remove('expanded');
        childrenContainer.innerHTML = '';
    } else {
        // Expandir
        expandedFolders.add(folderId);
        expandIcon.classList.add('expanded');
        childrenContainer.classList.add('expanded');
        
        // Carregar conteúdo da pasta
        childrenContainer.innerHTML = '<p style="padding: 10px; color: #999;">Carregando...</p>';
        
        try {
            const response = await fetch(`${API_BASE}/folders/${folderId}`);
            const data = await response.json();
            
            childrenContainer.innerHTML = '';
            
            if (data.subfolders.length === 0 && data.files.length === 0) {
                childrenContainer.innerHTML = '<p class="empty-folder">Pasta vazia</p>';
            } else {
                renderTree(data, childrenContainer, 1);
            }
            
            // Atualizar currentFolderId para operações de criação
            currentFolderId = folderId;
        } catch (error) {
            console.error('Erro ao carregar pasta:', error);
            childrenContainer.innerHTML = '<p style="padding: 10px; color: #e74c3c;">Erro ao carregar</p>';
        }
    }
}

// --- Modais e Criação ---

function showModal(id) {
    // Se for o modal de arquivo, carregar as pastas disponíveis
    if (id === 'file-modal') {
        loadFoldersForFileModal();
    }
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function customConfirm(message, callback) {
    document.getElementById('confirm-message').textContent = message;
    document.getElementById('confirm-modal').style.display = 'block';
    confirmCallback = callback;
}

function cancelConfirm() {
    document.getElementById('confirm-modal').style.display = 'none';
    confirmCallback = null;
}

function proceedConfirm() {
    document.getElementById('confirm-modal').style.display = 'none';
    if (confirmCallback) {
        confirmCallback();
        confirmCallback = null;
    }
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

async function createFolder() {
    const name = document.getElementById('new-folder-name').value.trim();
    
    if (!name) {
        alert('Por favor, insira o nome da pasta');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/folders/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                parent_id: currentFolderId
            })
        });

        if (response.ok) {
            document.getElementById('new-folder-name').value = '';
            closeModal('folder-modal');
            
            // Sempre recarregar a árvore completa
            loadTree();
        } else {
            const error = await response.json();
            alert('Erro ao criar pasta: ' + (error.error || 'Erro desconhecido'));
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao criar pasta');
    }
}

async function createFile() {
    const name = document.getElementById('new-file-name').value.trim();
    const url = document.getElementById('new-file-url').value.trim();
    const folderId = document.getElementById('new-file-folder').value || null;
    
    if (!name || !url) {
        alert('Por favor, preencha todos os campos');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/files/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                url: url,
                folder_id: folderId
            })
        });

        if (response.ok) {
            document.getElementById('new-file-name').value = '';
            document.getElementById('new-file-url').value = '';
            document.getElementById('new-file-folder').value = '';
            closeModal('file-modal');
            
            // Sempre recarregar a árvore completa
            loadTree();
        } else {
            const error = await response.json();
            alert('Erro ao adicionar arquivo: ' + (error.error || 'Erro desconhecido'));
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao adicionar arquivo');
    }
}

// Inicializar
loadTree();

// --- Funções de Remoção e Movimentação ---

async function loadFoldersForFileModal() {
    try {
        const response = await fetch(`${API_BASE}/folders/`);
        const data = await response.json();
        
        const select = document.getElementById('new-file-folder');
        select.innerHTML = '<option value="">Raiz</option>';
        
        // Função recursiva para adicionar pastas
        async function addFoldersToSelect(folders, prefix = '') {
            for (const folder of folders) {
                const option = document.createElement('option');
                option.value = folder.id;
                option.textContent = prefix + folder.name;
                select.appendChild(option);
                
                // Buscar subpastas
                const subResponse = await fetch(`${API_BASE}/folders/${folder.id}`);
                const subData = await subResponse.json();
                if (subData.subfolders && subData.subfolders.length > 0) {
                    await addFoldersToSelect(subData.subfolders, prefix + '  ');
                }
            }
        }
        
        if (data.subfolders && data.subfolders.length > 0) {
            await addFoldersToSelect(data.subfolders);
        }
    } catch (error) {
        console.error('Erro ao carregar pastas:', error);
    }
}

async function deleteFolder(folderId) {
    customConfirm('Tem certeza que deseja remover esta pasta e todo seu conteúdo?', async () => {
        try {
            const response = await fetch(`${API_BASE}/folders/${folderId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                loadTree();
            } else {
                const error = await response.json();
                alert('Erro ao remover pasta: ' + (error.error || 'Erro desconhecido'));
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao remover pasta');
        }
    });
}

async function deleteFile(fileId) {
    customConfirm('Tem certeza que deseja remover este arquivo?', async () => {
        try {
            const response = await fetch(`${API_BASE}/files/${fileId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                loadTree();
            } else {
                const error = await response.json();
                alert('Erro ao remover arquivo: ' + (error.error || 'Erro desconhecido'));
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao remover arquivo');
        }
    });
}

async function showMoveModal(fileId, fileName) {
    fileToMove = fileId;
    document.getElementById('move-file-name').textContent = `Movendo: ${fileName}`;
    
    // Buscar todas as pastas para popular o select
    try {
        const response = await fetch(`${API_BASE}/folders/`);
        const data = await response.json();
        
        const select = document.getElementById('move-destination');
        select.innerHTML = '<option value="">Raiz</option>';
        
        // Função recursiva para adicionar pastas
        async function addFoldersToSelect(folders, prefix = '') {
            for (const folder of folders) {
                const option = document.createElement('option');
                option.value = folder.id;
                option.textContent = prefix + folder.name;
                select.appendChild(option);
                
                // Buscar subpastas
                const subResponse = await fetch(`${API_BASE}/folders/${folder.id}`);
                const subData = await subResponse.json();
                if (subData.subfolders && subData.subfolders.length > 0) {
                    await addFoldersToSelect(subData.subfolders, prefix + '  ');
                }
            }
        }
        
        if (data.subfolders && data.subfolders.length > 0) {
            await addFoldersToSelect(data.subfolders);
        }
        
        showModal('move-modal');
    } catch (error) {
        console.error('Erro ao carregar pastas:', error);
        alert('Erro ao carregar pastas');
    }
}

async function confirmMoveFile() {
    if (!fileToMove) return;
    
    const destinationSelect = document.getElementById('move-destination');
    const destinationId = destinationSelect.value || null;

    try {
        const response = await fetch(`${API_BASE}/files/${fileToMove}/move`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                folder_id: destinationId
            })
        });

        if (response.ok) {
            closeModal('move-modal');
            fileToMove = null;
            loadTree();
        } else {
            const error = await response.json();
            alert('Erro ao mover arquivo: ' + (error.error || 'Erro desconhecido'));
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao mover arquivo');
    }
}
