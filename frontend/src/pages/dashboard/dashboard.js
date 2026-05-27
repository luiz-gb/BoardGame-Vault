import { getMe } from "../../shared/services/auth"
import { register, getGames, updateStatus, deleteGame, getById, updateGame, getStatusCount, searchGames } from "../../shared/services/gameServie"

const logoutBtn = document.querySelector('#logout-btn')
const addGameBtn = document.querySelector('#add-game-btn')
const openFilterBtn = document.querySelector('#open-filter-btn')

const modal = document.querySelector('#game-modal')
const modalCloseBtn = document.querySelector('#modal-close')
const modalCancelBtn = document.querySelector('#modal-cancel')

const filterModal = document.querySelector('#filter-modal')
const filterCloseBtn = document.querySelector('#filter-close')
const filterCancelBtn = document.querySelector('#filter-cancel')
const filterClearBtn = document.querySelector('#filter-clear')
const filterForm = document.querySelector('#filter-form')

const gameForm = document.querySelector('#game-form')

const gamesGrid = document.querySelector('#games-grid')
const emptyState = document.querySelector('#empty-state')

const userName = document.querySelector('#user-name')
const userAvatar = document.querySelector('#user-avatar')

const searchInput = document.querySelector('#search-input')

const filterMinPlayers = document.querySelector('#filter-min-players')
const filterMaxPlayers = document.querySelector('#filter-max-players')
const filterMinTime = document.querySelector('#filter-min-time')
const filterMaxTime = document.querySelector('#filter-max-time')
const filterStatusInput = document.querySelector('#filter-status')

const statTotal = document.querySelector('#stat-total')
const statQuero = document.querySelector('#stat-quero')
const statJogando = document.querySelector('#stat-jogando')
const statZerado = document.querySelector('#stat-zerado')
const statVendido = document.querySelector('#stat-vendido')
const statEmprestado = document.querySelector('#stat-emprestado')

const modalTitle = document.querySelector('#game-modal-title')

const gameNameInput = document.querySelector('#game-name-input')
const gameCategoryInput = document.querySelector('#game-category-input')
const gamePlayersInput = document.querySelector('#game-players-input')
const gameTimeInput = document.querySelector('#game-time-input')
const gameStatusInput = document.querySelector('#game-status-input')
const gameNotesInput = document.querySelector('#game-notes-input')

const gameFormError = document.querySelector('#game-form-error')

let games = []
let currentFilters = {}

function normalizeGame(game) {
  return {
    ...game,
    status: game.status?.toLowerCase()
  }
}

function openModal(editing = false) {
  modal.classList.remove('hidden')

  if (editing) {
    modalTitle.textContent = 'Editar Jogo'
  } else {
    modalTitle.textContent = 'Adicionar Novo Jogo'
  }
}

function closeModal() {
  modal.classList.add('hidden')
  gameForm.reset()
  gameFormError.classList.add('hidden')
  delete gameForm.dataset.id
}

function openFilterModal() {
  filterModal.classList.remove('hidden')
}

function closeFilterModal() {
  filterModal.classList.add('hidden')
}

function renderGames(gamesToRender) {
  gamesGrid.innerHTML = ''

  if (gamesToRender.length === 0) {
    emptyState.classList.remove('hidden')
    return
  }

  emptyState.classList.add('hidden')

  gamesToRender.forEach((game) => {
    const card = document.createElement('article')
    card.classList.add('game-card')
    
    if (game.status) {
        card.classList.add(`status-${game.status}`);
    }

    const notesHtml = game.notes 
      ? `<p class="game-notes-preview" title="${game.notes}">${game.notes}</p>` 
      : '';

    card.innerHTML = `
    <h3>${game.name}</h3>
    
    <div class="game-details">
        <span class="detail-item">📁 ${game.category}</span>
        <span class="detail-item">👥 ${game.players} jogadores</span>
        ${game.playTime ? `<span class="detail-item">⏳ ${game.playTime} min</span>` : ''}
    </div>
    
    ${notesHtml}

    <footer class="game-card-footer">
        <label for="quick-status-${game.id}" class="sr-only">Atualizar status</label>
        <select 
            id="quick-status-${game.id}" 
            class="quick-status-select status-${game.status}" 
            data-id="${game.id}"
            title="Mudar status rapidamente"
        >
            <option value="QUERO_JOGAR" ${game.status === 'QUERO_JOGAR' ? 'selected' : ''}>Quero Jogar</option>
            <option value="JOGANDO" ${game.status === 'JOGANDO' ? 'selected' : ''}>Jogando</option>
            <option value="ZERADO" ${game.status === 'ZERADO' ? 'selected' : ''}>Zerado</option>
            <option value="VENDIDO" ${game.status === 'VENDIDO' ? 'selected' : ''}>Vendido</option>
            <option value="EMPRESTADO" ${game.status === 'EMPRESTADO' ? 'selected' : ''}>Emprestado</option>
        </select>

        <div class="card-actions-buttons">
            <button type="button" class="btn-icon edit-btn" data-id="${game.id}" title="Editar detalhes completos">✎</button>
            <button type="button" class="btn-icon btn-delete delete-btn" data-id="${game.id}" title="Excluir jogo da coleção">🗑</button>
        </div>
    </footer>
`

    gamesGrid.appendChild(card)
  })
}

gamesGrid.addEventListener('change', async (e) => {
  if (e.target.classList.contains('quick-status-select')) {
    const gameId = e.target.dataset.id;
    const novoStatus = e.target.value;

    try {
      e.target.disabled = true;
      e.target.style.opacity = '0.5';

      await updateStatus(gameId, novoStatus); 
      await loadGames(currentFilters); 
      
    } catch (error) {
      await loadGames(currentFilters); 
    } finally {
      if (e.target) {
          e.target.disabled = false;
          e.target.style.opacity = '1';
      }
    }
  }
});

async function updateStats() {
  try {
    const response = await getStatusCount();
    
    statTotal.textContent = (response.QUERO_JOGAR || 0) + (response.JOGANDO || 0) + (response.ZERADO || 0) + (response.VENDIDO || 0) + (response.EMPRESTADO || 0);
    statQuero.textContent = response.QUERO_JOGAR || 0;
    statJogando.textContent = response.JOGANDO || 0;
    statZerado.textContent = response.ZERADO || 0;
    statVendido.textContent = response.VENDIDO || 0;
    statEmprestado.textContent = response.EMPRESTADO || 0;
  } catch(error) {
    console.error(error)
  }
}

async function loadGames(filters = {}) {
  try {
    const data = await searchGames(filters);
    console.log(data) 
    games = data; 
    
    updateStats()
    renderGames(games);
  } catch (error) {
    console.error("Erro ao carregar a lista de jogos:", error);
    emptyState.classList.remove('hidden');
  }
}

async function handleSearchAndFilter() {
  currentFilters = {
    name: searchInput.value.trim() || undefined,
    minPlayers: filterMinPlayers.value || undefined,
    maxPlayers: filterMaxPlayers.value || undefined,
    minTime: filterMinTime.value || undefined,
    maxTime: filterMaxTime.value || undefined,
    status: filterStatusInput.value || undefined
  };

  await loadGames(currentFilters);
}

addGameBtn.addEventListener('click', () => openModal())
openFilterBtn.addEventListener('click', openFilterModal)

modalCloseBtn.addEventListener('click', closeModal)
modalCancelBtn.addEventListener('click', closeModal)

filterCloseBtn.addEventListener('click', closeFilterModal)
filterCancelBtn.addEventListener('click', closeFilterModal)

filterClearBtn.addEventListener('click', () => {
  filterForm.reset();
  searchInput.value = '';
  handleSearchAndFilter();
  closeFilterModal();
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('token')
  window.location.href = '../login/'
})

searchInput.addEventListener('input', () => {
  handleSearchAndFilter();
})

filterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleSearchAndFilter();
  closeFilterModal();
})

gameForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  gameFormError.classList.add('hidden')

  try {
    const gameId = gameForm.dataset.id
    const playTimeValue = gameTimeInput.value.trim()
    const notesValue = gameNotesInput.value.trim()

    const gameData = {
      name: gameNameInput.value.trim(),
      category: gameCategoryInput.value.trim(),
      players: gamePlayersInput.value.trim(),
      playTime: playTimeValue === '' ? undefined : Number(playTimeValue),
      status: gameStatusInput.value,
      notes: notesValue === '' ? undefined : notesValue
    }

    const playersRegex = /^(\d+|\d+-\d+|\d+\+)$/

    if (!playersRegex.test(gameData.players)) {
      throw new Error('Formato de jogadores inválido. Ex: 1, 2-4, 4+')
    }

    if (gameData.playTime !== undefined && isNaN(gameData.playTime)) {
      throw new Error('O campo tempo de jogo deve ser número')
    }

    if (gameData.playTime !== undefined && gameData.playTime <= 0) {
      throw new Error('O tempo de jogo deve ser maior que 0')
    }

    const validStatus = [
      'QUERO_JOGAR',
      'EMPRESTADO',
      'JOGANDO',
      'VENDIDO',
      'ZERADO'
    ]

    if (!validStatus.includes(gameData.status)) {
      throw new Error('Status inválido')
    }

    if (gameId) {
        try {
            await updateGame(gameId, gameData)
        }
        catch (error) {
            await loadGames(currentFilters); 
            closeModal()
            return;
        }
    }
    else {
        await register(gameData)
    }
    
    await loadGames(currentFilters); 
    closeModal()

  } catch (error) {
    gameFormError.textContent = error.message
    gameFormError.classList.remove('hidden')
  }
})

gamesGrid.addEventListener('click', async (e) => {
  const editBtn = e.target.closest('.edit-btn')
  const deleteBtn = e.target.closest('.delete-btn')

  if (deleteBtn) {
    const gameId = deleteBtn.dataset.id

    try {
        await deleteGame(gameId)
    }
    catch(error) {
        loadGames(currentFilters)
        updateStats()
        return;
    }

    loadGames(currentFilters)
    updateStats()
  }

  if (editBtn) {
    const gameId = editBtn.dataset.id

    let game = null;

    try {
        const response = await getById(gameId)
        game = response;
    }
    catch (error) {
        alert("Erro ao buscar dados do game!")
        return;
    }
    
    gameForm.dataset.id = game.id

    gameNameInput.value = game.name
    gameCategoryInput.value = game.category
    gamePlayersInput.value = game.players
    gameTimeInput.value = game.playTime ?? ''
    gameStatusInput.value = game.status
    gameNotesInput.value = game.notes ?? ''

    openModal(true)
  }
})

userName.textContent = 'Luiz'
userAvatar.textContent = 'L'

async function loadUser() {
    try {
      const response = await getMe();

      userName.textContent = response.name
      userAvatar.textContent = response.name[0].toUpperCase()

    }
    catch (error) {
      alert("Erro ao carregar usuário.")
    }
}

loadUser()

loadGames()