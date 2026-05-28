// common.js

function initData() {
    if (!localStorage.getItem('users')) {
        const users = [
            { id: 1, email: 'doctor@cantilen.ru', password: '123', full_name: 'Петров Александр Владимирович', role: 'doctor', phone: '+7 999 111-22-33', specialization: 'Офтальмолог', clinic: 'Медицинский центр "Здоровое зрение"', is_active: true },
            { id: 2, email: 'optician@cantilen.ru', password: '123', full_name: 'Иванова Мария Алексеевна', role: 'optician', phone: '+7 999 444-55-66', salon: 'Салон Центральный', is_active: true }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    if (!localStorage.getItem('patients')) {
        const patients = [
            { id: 101, full_name: 'Иванов Иван Иванович', birth_date: '1980-05-15', phone: '+7 999 123-45-67', email: 'ivanov@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 102, full_name: 'Петрова Светлана Михайловна', birth_date: '1975-11-22', phone: '+7 999 234-56-78', email: 'petrova@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 103, full_name: 'Сидоров Алексей Петрович', birth_date: '1992-03-03', phone: '+7 999 345-67-89', email: 'sidorov@example.com', created_at: new Date().toISOString().slice(0,10) }
        ];
        localStorage.setItem('patients', JSON.stringify(patients));
    }
    if (!localStorage.getItem('prescriptions')) {
        const prescriptions = [
            { id: 1001, unique_code: 'A3F9K2', patient_id: 101, doctor_id: 1, sph: -2.00, cyl: -0.75, axis: 90, add: 0, pd: 64, valid_until: '2026-05-20', status: 'Выкуплен', created_at: '2025-05-20' },
            { id: 1002, unique_code: 'B4G7L1', patient_id: 102, doctor_id: 1, sph: -3.25, cyl: -1.00, axis: 85, add: 1.5, pd: 62, valid_until: '2026-05-18', status: 'Принят в оптике', created_at: '2025-05-18' },
            { id: 1003, unique_code: 'C5H8M2', patient_id: 103, doctor_id: 1, sph: -1.50, cyl: -0.50, axis: 95, add: 0, pd: 66, valid_until: '2026-05-15', status: 'Передан пациенту', created_at: '2025-05-15' }
        ];
        localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
    }
    if (!localStorage.getItem('orders')) {
        const orders = [
            { id: 2001, order_number: 'ORD-1001', patient_id: 101, optician_id: 2, prescription_id: 1001, status: 'Выкуплен', comment: 'Обычные очки', created_at: '2025-05-20' },
            { id: 2002, order_number: 'ORD-1002', patient_id: 102, optician_id: 2, prescription_id: 1002, status: 'Заказан', comment: 'Линзы с покрытием', created_at: '2025-05-19' },
            { id: 2003, order_number: 'ORD-1003', patient_id: 103, optician_id: 2, prescription_id: 1003, status: 'Принят в оптике', comment: 'Требуется примерка', created_at: '2025-05-18' }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
    setCurrentUser(null);
    window.location.href = 'index.html';
}

function generateOrderNumber() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    let maxNum = 0;
    orders.forEach(o => {
        let num = parseInt(o.order_number.replace('ORD-', ''));
        if (!isNaN(num) && num > maxNum) maxNum = num;
    });
    return `ORD-${maxNum + 1}`;
}

function generatePrescriptionCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    const prescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];
    const existingCodes = new Set(prescriptions.map(p => p.unique_code));
    let code;
    do {
        code = '';
        for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    } while (existingCodes.has(code));
    return code;
}

// === УВЕДОМЛЕНИЯ (TOAST) ===
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle');
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}



// common.js

function initData() {
    // Пользователи (врачи, сотрудники, админ)
    if (!localStorage.getItem('users')) {
        const users = [
            { id: 1, email: 'doctor@cantilen.ru', password: '123', full_name: 'Петров Александр Владимирович', role: 'doctor', phone: '+7 999 111-22-33', specialization: 'Офтальмолог', clinic: 'Медицинский центр "Здоровое зрение"', is_active: true },
            { id: 2, email: 'optician@cantilen.ru', password: '123', full_name: 'Иванова Мария Алексеевна', role: 'optician', phone: '+7 999 444-55-66', salon: 'Салон Центральный', is_active: true },
            { id: 3, email: 'admin@cantilen.ru', password: 'admin', full_name: 'Администратор Системы', role: 'admin', phone: '', is_active: true }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    // Пациенты
    if (!localStorage.getItem('patients')) {
        const patients = [
            { id: 101, full_name: 'Иванов Иван Иванович', birth_date: '1980-05-15', phone: '+7 999 123-45-67', email: 'ivanov@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 102, full_name: 'Петрова Светлана Михайловна', birth_date: '1975-11-22', phone: '+7 999 234-56-78', email: 'petrova@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 103, full_name: 'Сидоров Алексей Петрович', birth_date: '1992-03-03', phone: '+7 999 345-67-89', email: 'sidorov@example.com', created_at: new Date().toISOString().slice(0,10) }
        ];
        localStorage.setItem('patients', JSON.stringify(patients));
    }
    // Рецепты
    if (!localStorage.getItem('prescriptions')) {
        const prescriptions = [
            { id: 1001, unique_code: 'A3F9K2', patient_id: 101, doctor_id: 1, sph: -2.00, cyl: -0.75, axis: 90, add: 0, pd: 64, valid_until: '2026-05-20', status: 'Выкуплен', created_at: '2025-05-20' },
            { id: 1002, unique_code: 'B4G7L1', patient_id: 102, doctor_id: 1, sph: -3.25, cyl: -1.00, axis: 85, add: 1.5, pd: 62, valid_until: '2026-05-18', status: 'Принят в оптике', created_at: '2025-05-18' },
            { id: 1003, unique_code: 'C5H8M2', patient_id: 103, doctor_id: 1, sph: -1.50, cyl: -0.50, axis: 95, add: 0, pd: 66, valid_until: '2026-05-15', status: 'Передан пациенту', created_at: '2025-05-15' }
        ];
        localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
    }
    // Заказы
    if (!localStorage.getItem('orders')) {
        const orders = [
            { id: 2001, order_number: 'ORD-1001', patient_id: 101, optician_id: 2, prescription_id: 1001, status: 'Выкуплен', items: 'Очки с диоптриями', amount: 3500, comment: 'Обычные очки', created_at: '2025-05-20' },
            { id: 2002, order_number: 'ORD-1002', patient_id: 102, optician_id: 2, prescription_id: 1002, status: 'Заказан', items: 'Линзы с покрытием', amount: 2800, comment: 'Линзы с покрытием', created_at: '2025-05-19' },
            { id: 2003, order_number: 'ORD-1003', patient_id: 103, optician_id: 2, prescription_id: 1003, status: 'Принят в оптике', items: 'Оправа и линзы', amount: 5200, comment: 'Требуется примерка', created_at: '2025-05-18' }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    // Салоны (stores)
    if (!localStorage.getItem('stores')) {
        const stores = [
            { id: 1, name: 'Салон Центральный', address: 'ул. Ленина, 10' },
            { id: 2, name: 'Салон Северный', address: 'пр. Мира, 25' },
            { id: 3, name: 'Салон Южный', address: 'ул. Гагарина, 8' }
        ];
        localStorage.setItem('stores', JSON.stringify(stores));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
    setCurrentUser(null);
    window.location.href = 'index.html';
}

function generateOrderNumber() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    let maxNum = 0;
    orders.forEach(o => {
        let num = parseInt(o.order_number.replace('ORD-', ''));
        if (!isNaN(num) && num > maxNum) maxNum = num;
    });
    return `ORD-${maxNum + 1}`;
}

function generatePrescriptionCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    const prescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];
    const existingCodes = new Set(prescriptions.map(p => p.unique_code));
    let code;
    do {
        code = '';
        for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    } while (existingCodes.has(code));
    return code;
}

// === УВЕДОМЛЕНИЯ (TOAST) ===
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle');
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// === УПРАВЛЕНИЕ САЛОНАМИ ===
function getStores() {
    return JSON.parse(localStorage.getItem('stores')) || [];
}

function addStore(store) {
    const stores = getStores();
    const newId = Date.now();
    stores.push({ id: newId, ...store });
    localStorage.setItem('stores', JSON.stringify(stores));
    return newId;
}

function updateStore(id, data) {
    const stores = getStores();
    const idx = stores.findIndex(s => s.id === id);
    if (idx !== -1) {
        stores[idx] = { ...stores[idx], ...data };
        localStorage.setItem('stores', JSON.stringify(stores));
        return true;
    }
    return false;
}

function deleteStore(id) {
    let stores = getStores();
    stores = stores.filter(s => s.id !== id);
    localStorage.setItem('stores', JSON.stringify(stores));
}

// === УПРАВЛЕНИЕ ВРАЧАМИ (пользователи с role='doctor') ===
function getDoctors() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    return users.filter(u => u.role === 'doctor');
}

function addDoctor(doctor) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const newId = Date.now();
    const newDoctor = {
        id: newId,
        email: doctor.email,
        password: doctor.password,
        full_name: doctor.full_name,
        role: 'doctor',
        phone: doctor.phone || '',
        specialization: doctor.specialization || '',
        clinic: doctor.clinic || '',
        is_active: true
    };
    users.push(newDoctor);
    localStorage.setItem('users', JSON.stringify(users));
    return newId;
}

function updateDoctor(id, data) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const idx = users.findIndex(u => u.id === id && u.role === 'doctor');
    if (idx !== -1) {
        users[idx] = { ...users[idx], ...data };
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    }
    return false;
}

function toggleDoctorStatus(id, isActive) {
    return updateDoctor(id, { is_active: isActive });
}
// common.js

function initData() {
    if (!localStorage.getItem('users')) {
        const users = [
            { id: 1, email: 'doctor@cantilen.ru', password: '123', full_name: 'Петров Александр Владимирович', role: 'doctor', phone: '+7 999 111-22-33', specialization: 'Офтальмолог', clinic: 'Медицинский центр "Здоровое зрение"', is_active: true },
            { id: 2, email: 'optician@cantilen.ru', password: '123', full_name: 'Иванова Мария Алексеевна', role: 'optician', phone: '+7 999 444-55-66', salon: 'Салон Центральный', is_active: true },
            { id: 3, email: 'admin@cantilen.ru', password: 'admin', full_name: 'Администратор Системы', role: 'admin', phone: '', is_active: true }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    if (!localStorage.getItem('patients')) {
        const patients = [
            { id: 101, full_name: 'Иванов Иван Иванович', birth_date: '1980-05-15', phone: '+7 999 123-45-67', email: 'ivanov@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 102, full_name: 'Петрова Светлана Михайловна', birth_date: '1975-11-22', phone: '+7 999 234-56-78', email: 'petrova@example.com', created_at: new Date().toISOString().slice(0,10) },
            { id: 103, full_name: 'Сидоров Алексей Петрович', birth_date: '1992-03-03', phone: '+7 999 345-67-89', email: 'sidorov@example.com', created_at: new Date().toISOString().slice(0,10) }
        ];
        localStorage.setItem('patients', JSON.stringify(patients));
    }
    if (!localStorage.getItem('prescriptions')) {
        const prescriptions = [
            { id: 1001, unique_code: 'A3F9K2', patient_id: 101, doctor_id: 1, sph: -2.00, cyl: -0.75, axis: 90, add: 0, pd: 64, valid_until: '2026-05-20', status: 'Выкуплен', created_at: '2025-05-20' },
            { id: 1002, unique_code: 'B4G7L1', patient_id: 102, doctor_id: 1, sph: -3.25, cyl: -1.00, axis: 85, add: 1.5, pd: 62, valid_until: '2026-05-18', status: 'Принят в оптике', created_at: '2025-05-18' },
            { id: 1003, unique_code: 'C5H8M2', patient_id: 103, doctor_id: 1, sph: -1.50, cyl: -0.50, axis: 95, add: 0, pd: 66, valid_until: '2026-05-15', status: 'Передан пациенту', created_at: '2025-05-15' }
        ];
        localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
    }
    if (!localStorage.getItem('orders')) {
        const orders = [
            { id: 2001, order_number: 'ORD-1001', patient_id: 101, optician_id: 2, prescription_id: 1001, status: 'Выкуплен', items: 'Очки с диоптриями', amount: 3500, comment: 'Обычные очки', created_at: '2025-05-20' },
            { id: 2002, order_number: 'ORD-1002', patient_id: 102, optician_id: 2, prescription_id: 1002, status: 'Заказан', items: 'Линзы с покрытием', amount: 2800, comment: 'Линзы с покрытием', created_at: '2025-05-19' },
            { id: 2003, order_number: 'ORD-1003', patient_id: 103, optician_id: 2, prescription_id: 1003, status: 'Принят в оптике', items: 'Оправа и линзы', amount: 5200, comment: 'Требуется примерка', created_at: '2025-05-18' }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    if (!localStorage.getItem('stores')) {
        const stores = [
            { id: 1, name: 'Салон Центральный', address: 'ул. Ленина, 10' },
            { id: 2, name: 'Салон Северный', address: 'пр. Мира, 25' },
            { id: 3, name: 'Салон Южный', address: 'ул. Гагарина, 8' }
        ];
        localStorage.setItem('stores', JSON.stringify(stores));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
    setCurrentUser(null);
    window.location.href = 'index.html';
}

function generateOrderNumber() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    let maxNum = 0;
    orders.forEach(o => {
        let num = parseInt(o.order_number.replace('ORD-', ''));
        if (!isNaN(num) && num > maxNum) maxNum = num;
    });
    return `ORD-${maxNum + 1}`;
}

function generatePrescriptionCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    const prescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];
    const existingCodes = new Set(prescriptions.map(p => p.unique_code));
    let code;
    do {
        code = '';
        for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    } while (existingCodes.has(code));
    return code;
}

function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle');
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// === УПРАВЛЕНИЕ САЛОНАМИ ===
function getStores() {
    return JSON.parse(localStorage.getItem('stores')) || [];
}

function addStore(store) {
    const stores = getStores();
    const newId = Date.now();
    stores.push({ id: newId, ...store });
    localStorage.setItem('stores', JSON.stringify(stores));
    return newId;
}

function updateStore(id, data) {
    const stores = getStores();
    const idx = stores.findIndex(s => s.id === id);
    if (idx !== -1) {
        stores[idx] = { ...stores[idx], ...data };
        localStorage.setItem('stores', JSON.stringify(stores));
        return true;
    }
    return false;
}

function deleteStore(id) {
    let stores = getStores();
    stores = stores.filter(s => s.id !== id);
    localStorage.setItem('stores', JSON.stringify(stores));
}

// === УПРАВЛЕНИЕ ВРАЧАМИ ===
function getDoctors() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    return users.filter(u => u.role === 'doctor');
}

function addDoctor(doctor) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const newId = Date.now();
    const newDoctor = {
        id: newId,
        email: doctor.email,
        password: doctor.password,
        full_name: doctor.full_name,
        role: 'doctor',
        phone: doctor.phone || '',
        specialization: doctor.specialization || '',
        clinic: doctor.clinic || '',
        is_active: true
    };
    users.push(newDoctor);
    localStorage.setItem('users', JSON.stringify(users));
    return newId;
}

function updateDoctor(id, data) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const idx = users.findIndex(u => u.id === id && u.role === 'doctor');
    if (idx !== -1) {
        users[idx] = { ...users[idx], ...data };
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    }
    return false;
}

function toggleDoctorStatus(id, isActive) {
    return updateDoctor(id, { is_active: isActive });
}