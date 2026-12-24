/** FitZone Pro - Gym & Fitness Management System Engine (Backend-Integrated) */

const DB_KEY = 'fitzone_gym_db_v2';
const AUTH_KEY = 'fitzone_gym_admin_auth';

function getInitialSeedData() {
  const now = new Date();
  const formatDate = (d) => d.toISOString().split('T')[0];

  const dMinus30 = new Date(now); dMinus30.setDate(now.getDate() - 30);
  const dMinus60 = new Date(now); dMinus60.setDate(now.getDate() - 60);
  const dMinus90 = new Date(now); dMinus90.setDate(now.getDate() - 90);
  const dPlus5 = new Date(now); dPlus5.setDate(now.getDate() + 5);
  const dPlus30 = new Date(now); dPlus30.setDate(now.getDate() + 30);
  const dPlus180 = new Date(now); dPlus180.setDate(now.getDate() + 180);
  const dMinus5 = new Date(now); dMinus5.setDate(now.getDate() - 5);

  return {
    trainers: [
      { id: 'TR-1', name: 'Rahul Singh', role: 'Head Strength Coach', phone: '9876543210', avatar: '🏋️', exp: '10+ yrs', cert: 'ACE Certified' },
      { id: 'TR-2', name: 'Priya Kapoor', role: 'Yoga & Flexibility Expert', phone: '9812345678', avatar: '🧘', exp: '7+ yrs', cert: 'Certified Yoga Master' },
      { id: 'TR-3', name: 'Vikram Joshi', role: 'Cardio & HIIT Specialist', phone: '9765432109', avatar: '🏃', exp: '6+ yrs', cert: 'NASM Trainer' },
      { id: 'TR-4', name: 'Ananya Sharma', role: 'CrossFit & Nutrition Coach', phone: '9988776655', avatar: '🥗', exp: '5+ yrs', cert: 'Precision Nutrition' },
    ],
    members: [
      { id: 'FZ-1001', code: 'FZ-1001', name: 'Arjun Malhotra', phone: '9876543210', email: 'arjun@example.com', plan: 'Premium', startDate: formatDate(dMinus60), expiryDate: formatDate(dPlus30), feeStatus: 'Paid', trainerId: 'TR-1', goal: 'Muscle Gain', joinDate: formatDate(dMinus60) },
      { id: 'FZ-1002', code: 'FZ-1002', name: 'Neha Gupta', phone: '9812345678', email: 'neha@example.com', plan: 'Basic', startDate: formatDate(dMinus30), expiryDate: formatDate(dPlus5), feeStatus: 'Paid', trainerId: 'TR-2', goal: 'Weight Loss', joinDate: formatDate(dMinus30) },
      { id: 'FZ-1003', code: 'FZ-1003', name: 'Rohit Sharma', phone: '9765432109', email: 'rohit@example.com', plan: 'VIP', startDate: formatDate(dMinus90), expiryDate: formatDate(dMinus5), feeStatus: 'Pending', trainerId: 'TR-3', goal: 'Endurance', joinDate: formatDate(dMinus90) },
      { id: 'FZ-1004', code: 'FZ-1004', name: 'Pooja Patel', phone: '9988776655', email: 'pooja@example.com', plan: 'Annual Elite', startDate: formatDate(dMinus30), expiryDate: formatDate(dPlus180), feeStatus: 'Paid', trainerId: 'TR-4', goal: 'General Fitness', joinDate: formatDate(dMinus30) },
      { id: 'FZ-1005', code: 'FZ-1005', name: 'Vikas Verma', phone: '9898989898', email: 'vikas@example.com', plan: 'Basic', startDate: formatDate(dMinus30), expiryDate: formatDate(dPlus30), feeStatus: 'Paid', trainerId: 'TR-1', goal: 'Weight Loss', joinDate: formatDate(dMinus30) },
      { id: 'FZ-1006', code: 'FZ-1006', name: 'Sneha Reddy', phone: '9123456789', email: 'sneha@example.com', plan: 'Premium', startDate: formatDate(dMinus90), expiryDate: formatDate(dMinus5), feeStatus: 'Pending', trainerId: 'TR-2', goal: 'Flexibility', joinDate: formatDate(dMinus90) },
    ],
    payments: [
      { id: 'REC-1001', receiptNo: 'REC-1001', memberId: 'FZ-1001', memberName: 'Arjun Malhotra', date: formatDate(dMinus60), amount: 1999, type: 'Plan Renewal', mode: 'UPI' },
      { id: 'REC-1002', receiptNo: 'REC-1002', memberId: 'FZ-1002', memberName: 'Neha Gupta', date: formatDate(dMinus30), amount: 999, type: 'New Membership', mode: 'Cash' },
      { id: 'REC-1003', receiptNo: 'REC-1003', memberId: 'FZ-1004', memberName: 'Pooja Patel', date: formatDate(dMinus30), amount: 19999, type: 'New Membership', mode: 'NetBanking' },
      { id: 'REC-1004', receiptNo: 'REC-1004', memberId: 'FZ-1005', memberName: 'Vikas Verma', date: formatDate(dMinus30), amount: 999, type: 'New Membership', mode: 'UPI' },
    ],
    attendance: [
      { id: 'ATT-1', memberId: 'FZ-1001', memberName: 'Arjun Malhotra', date: formatDate(now), checkIn: '07:30 AM', checkOut: '08:45 AM', duration: 75, status: 'Completed' },
      { id: 'ATT-2', memberId: 'FZ-1004', memberName: 'Pooja Patel', date: formatDate(now), checkIn: '08:00 AM', checkOut: '09:00 AM', duration: 60, status: 'Completed' },
      { id: 'ATT-3', memberId: 'FZ-1005', memberName: 'Vikas Verma', date: formatDate(now), checkIn: '06:15 AM', checkOut: '07:15 AM', duration: 60, status: 'Completed' },
    ],
    plans: [
      { name: 'Basic', price: 999, period: '/month', features: ['Gym floor access', 'Cardio equipment', 'Locker facility', 'Group classes (2/wk)', 'Basic workout plan'] },
      { name: 'Premium', price: 1999, period: '/month', popular: true, features: ['Everything in Basic', 'Personal trainer (4 sessions)', 'Custom diet plan', 'All group classes', 'Steam & sauna access', 'Progress tracking app'] },
      { name: 'VIP', price: 2999, period: '/month', features: ['Everything in Premium', 'Dedicated personal trainer', 'Nutritionist consultation', 'Priority equipment access', 'Supplement guidance', '24/7 gym access'] },
      { name: 'Annual Elite', price: 19999, period: '/year', features: ['All VIP features for 12 months', '2 months free included', 'Free workout gear kit', 'Complimentary guest passes (10/yr)', 'Dedicated locker'] },
    ]
  };
}

class GymBackendService {
  constructor() {
    this.localData = this.loadLocal();
  }

  loadLocal() {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) { return getInitialSeedData(); }
    }
    const seed = getInitialSeedData();
    localStorage.setItem(DB_KEY, JSON.stringify(seed));
    return seed;
  }

  saveLocal() {
    localStorage.setItem(DB_KEY, JSON.stringify(this.localData));
  }

  resetLocal() {
    this.localData = getInitialSeedData();
    this.saveLocal();
  }

  updateSyncBadge(isOnline) {
    const badge = document.getElementById('db-sync-status');
    if (!badge) return;
    if (isOnline) {
      badge.textContent = '🟢 PostgreSQL Connected';
      badge.style.background = 'rgba(34,197,94,0.2)';
      badge.style.color = '#4ade80';
      badge.style.borderColor = 'rgba(34,197,94,0.4)';
    } else {
      badge.textContent = '🟡 Offline (Local Storage)';
      badge.style.background = 'rgba(245,158,11,0.2)';
      badge.style.color = '#fbbf24';
      badge.style.borderColor = 'rgba(245,158,11,0.4)';
    }
  }

  async fetchMembers() {
    try {
      const res = await fetch('/api/gym/members');
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          const apiMembers = json.data.map(m => ({
            id: m.id,
            code: m.code || m.id,
            name: m.name,
            phone: m.phone,
            email: m.email,
            plan: m.plan,
            startDate: m.startDate ? String(m.startDate).split('T')[0] : '',
            expiryDate: m.expiryDate ? String(m.expiryDate).split('T')[0] : '',
            feeStatus: m.feeStatus,
            trainerId: m.trainerId,
            goal: m.goal || 'General Fitness',
            joinDate: m.createdAt ? String(m.createdAt).split('T')[0] : ''
          }));
          this.localData.members = apiMembers;
          this.saveLocal();
          this.updateSyncBadge(true);
          return apiMembers;
        }
      }
    } catch (e) {}
    this.updateSyncBadge(false);
    return this.localData.members || [];
  }

  async addMember(data) {
    try {
      const res = await fetch('/api/gym/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          const m = json.data;
          const memberObj = {
            id: m.id,
            code: m.code || m.id,
            name: m.name,
            phone: m.phone,
            email: m.email,
            plan: m.plan,
            startDate: String(m.startDate).split('T')[0],
            expiryDate: String(m.expiryDate).split('T')[0],
            feeStatus: m.feeStatus,
            trainerId: m.trainerId,
            goal: m.goal,
            joinDate: String(m.createdAt || new Date().toISOString()).split('T')[0]
          };
          this.localData.members.unshift(memberObj);
          this.saveLocal();
          return memberObj;
        }
      }
    } catch (e) {}

    // Fallback
    const idNumber = Math.floor(1000 + Math.random() * 9000);
    const id = `FZ-${idNumber}`;
    const newMember = { id, code: id, joinDate: new Date().toISOString().split('T')[0], ...data };
    this.localData.members.unshift(newMember);
    this.saveLocal();
    return newMember;
  }

  async updateMember(id, fields) {
    try {
      const res = await fetch(`/api/gym/members/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          const idx = this.localData.members.findIndex(m => m.id === id);
          if (idx !== -1) {
            this.localData.members[idx] = { ...this.localData.members[idx], ...fields };
            this.saveLocal();
          }
          return json.data;
        }
      }
    } catch (e) {}

    const idx = this.localData.members.findIndex(m => m.id === id);
    if (idx !== -1) {
      this.localData.members[idx] = { ...this.localData.members[idx], ...fields };
      this.saveLocal();
      return this.localData.members[idx];
    }
    return null;
  }

  async deleteMember(id) {
    try {
      await fetch(`/api/gym/members/${id}`, { method: 'DELETE' });
    } catch (e) {}
    this.localData.members = this.localData.members.filter(m => m.id !== id);
    this.saveLocal();
  }

  async fetchPayments() {
    try {
      const res = await fetch('/api/gym/payments');
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          const apiPayments = json.data.map(p => ({
            id: p.receiptNo || p.id,
            receiptNo: p.receiptNo || p.id,
            memberId: p.memberId,
            memberName: p.memberName,
            date: String(p.date || p.createdAt).split('T')[0],
            amount: p.amount,
            type: p.type,
            mode: p.mode
          }));
          this.localData.payments = apiPayments;
          this.saveLocal();
          return apiPayments;
        }
      }
    } catch (e) {}
    return this.localData.payments || [];
  }

  async recordPayment(data) {
    try {
      const res = await fetch('/api/gym/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          const p = json.data;
          const payObj = {
            id: p.receiptNo || p.id,
            receiptNo: p.receiptNo || p.id,
            memberId: p.memberId,
            memberName: p.memberName,
            date: String(p.date || new Date().toISOString()).split('T')[0],
            amount: p.amount,
            type: p.type,
            mode: p.mode
          };
          this.localData.payments.unshift(payObj);
          // Update local member object
          const member = this.localData.members.find(m => m.id === data.memberId);
          if (member) {
            member.feeStatus = 'Paid';
            if (data.extendMonths > 0) {
              const curExp = new Date(member.expiryDate);
              const baseDate = curExp > new Date() ? curExp : new Date();
              baseDate.setMonth(baseDate.getMonth() + Number(data.extendMonths));
              member.expiryDate = baseDate.toISOString().split('T')[0];
            }
          }
          this.saveLocal();
          return payObj;
        }
      }
    } catch (e) {}

    // Fallback
    const receiptId = `REC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment = { id: receiptId, receiptNo: receiptId, date: new Date().toISOString().split('T')[0], ...data };
    this.localData.payments.unshift(newPayment);
    const member = this.localData.members.find(m => m.id === data.memberId);
    if (member) {
      member.feeStatus = 'Paid';
      if (data.extendMonths > 0) {
        const curExp = new Date(member.expiryDate);
        const baseDate = curExp > new Date() ? curExp : new Date();
        baseDate.setMonth(baseDate.getMonth() + Number(data.extendMonths));
        member.expiryDate = baseDate.toISOString().split('T')[0];
      }
    }
    this.saveLocal();
    return newPayment;
  }

  async fetchAttendance() {
    try {
      const res = await fetch('/api/gym/attendance');
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          const apiAtt = json.data.map(a => ({
            id: a.id,
            memberId: a.memberId,
            memberName: a.memberName,
            date: String(a.date || a.createdAt).split('T')[0],
            checkIn: a.checkIn,
            checkOut: a.checkOut || 'Active',
            duration: a.duration || 0,
            status: a.status
          }));
          this.localData.attendance = apiAtt;
          this.saveLocal();
          return apiAtt;
        }
      }
    } catch (e) {}
    return this.localData.attendance || [];
  }

  async recordAttendance(memberId, memberName, checkIn, checkOut = 'Active', duration = 0, action = 'checkin') {
    try {
      const res = await fetch('/api/gym/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberId, action })
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          await this.fetchAttendance();
          return json.data;
        }
      }
    } catch (e) {}

    const today = new Date().toISOString().split('T')[0];
    const newAtt = {
      id: `ATT-${Date.now()}`,
      memberId,
      memberName,
      date: today,
      checkIn,
      checkOut,
      duration,
      status: checkOut === 'Active' ? 'Checked In' : 'Completed'
    };
    this.localData.attendance.unshift(newAtt);
    this.saveLocal();
    return newAtt;
  }

  async fetchTrainers() {
    try {
      const res = await fetch('/api/gym/trainers');
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          this.localData.trainers = json.data;
          this.saveLocal();
          return json.data;
        }
      }
    } catch (e) {}
    return this.localData.trainers || [];
  }

  async addTrainer(data) {
    try {
      const res = await fetch('/api/gym/trainers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          this.localData.trainers.push(json.data);
          this.saveLocal();
          return json.data;
        }
      }
    } catch (e) {}

    const newTrainer = { id: `TR-${Date.now()}`, avatar: '🏋️', ...data };
    this.localData.trainers.push(newTrainer);
    this.saveLocal();
    return newTrainer;
  }

  getMemberStatus(member) {
    const today = new Date();
    today.setHours(0,0,0,0);
    const exp = new Date(member.expiryDate);
    exp.setHours(0,0,0,0);
    const diffTime = exp - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { status: 'EXPIRED', label: 'Expired', badgeClass: 'badge-expired', daysLeft: diffDays };
    if (diffDays <= 7) return { status: 'EXPIRING', label: `Expiring (${diffDays}d)`, badgeClass: 'badge-expiring', daysLeft: diffDays };
    return { status: 'ACTIVE', label: 'Active', badgeClass: 'badge-active', daysLeft: diffDays };
  }
}

const service = new GymBackendService();

// AUTHENTICATION LOGIC
let isAdminLoggedIn = false;

function checkAuth() {
  isAdminLoggedIn = localStorage.getItem(AUTH_KEY) === 'true';
  const banner = document.getElementById('admin-banner');
  const toggleBtn = document.getElementById('btn-toggle-admin');

  if (isAdminLoggedIn) {
    banner.classList.remove('hidden');
    toggleBtn.textContent = '👤 Logout Admin';
    toggleBtn.classList.replace('btn-primary', 'btn-outline');
  } else {
    banner.classList.add('hidden');
    toggleBtn.textContent = '🔐 Admin Login';
    toggleBtn.classList.replace('btn-outline', 'btn-primary');
  }
}

// RENDER FUNCTIONS
function renderPublicPlans() {
  const container = document.getElementById('plans-container');
  if (!container) return;
  const plans = service.localData.plans || getInitialSeedData().plans;
  container.innerHTML = plans.map(p => `
    <div class="glass glass-card plan-card ${p.popular ? 'featured' : ''}">
      ${p.popular ? '<span class="plan-badge">Popular</span>' : ''}
      <h3 style="font-family: var(--font-display);">${p.name}</h3>
      <div class="plan-price">₹${p.price.toLocaleString()}<span>${p.period}</span></div>
      <ul class="plan-features">
        ${p.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <button type="button" class="btn ${p.popular ? 'btn-primary' : 'btn-outline'} btn-block select-plan" data-plan="${p.name}">Select ${p.name} Plan</button>
    </div>
  `).join('');

  container.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.dataset.plan;
      const select = document.getElementById('mem-plan');
      if (select) select.value = planName;
      showToast(`Selected: ${planName} Plan`);
      document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderPublicTrainers() {
  const container = document.getElementById('trainers-public-grid');
  if (!container) return;
  const trainers = service.localData.trainers;
  container.innerHTML = trainers.map(t => `
    <div class="glass glass-card trainer-card">
      <div class="trainer-avatar">${t.avatar || '🏋️'}</div>
      <h4>${t.name}</h4>
      <p class="trainer-role">${t.role}</p>
      <p>${t.cert || 'Certified Coach'} · ${t.exp || '5+ yrs exp'}</p>
    </div>
  `).join('');
}

function populateTrainerSelects() {
  const trainers = service.localData.trainers;
  const options = trainers.map(t => `<option value="${t.id}">${t.name} (${t.role})</option>`).join('');
  ['mem-trainer', 'edit-mem-trainer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = options;
  });
}

function populateMemberSelects() {
  const members = service.localData.members;
  const options = '<option value="">-- Select Member --</option>' + members.map(m => `<option value="${m.id}">${m.name} (${m.code || m.id} - ${m.plan})</option>`).join('');

  ['checkin-member-select', 'pay-member-select'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = options;
  });
}

function renderDashboardStats() {
  const members = service.localData.members;
  const payments = service.localData.payments;
  const attendance = service.localData.attendance;
  const trainers = service.localData.trainers;
  const todayStr = new Date().toISOString().split('T')[0];

  let totalMembers = members.length;
  let activeMembers = 0;
  let expiredOrExpiring = 0;
  let pendingFeesCount = 0;
  let pendingFeesAmount = 0;

  const expiringAlertMembers = [];

  members.forEach(m => {
    const statusObj = service.getMemberStatus(m);
    if (statusObj.status === 'ACTIVE') activeMembers++;
    if (statusObj.status === 'EXPIRING' || statusObj.status === 'EXPIRED') {
      expiredOrExpiring++;
      expiringAlertMembers.push({ ...m, statusObj });
    }
    if (m.feeStatus === 'Pending') {
      pendingFeesCount++;
      pendingFeesAmount += (m.plan === 'VIP' ? 2999 : m.plan === 'Premium' ? 1999 : 999);
    }
  });

  const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const todayAttendance = attendance.filter(a => a.date === todayStr).length;

  document.getElementById('stat-total-members').textContent = totalMembers;
  document.getElementById('stat-active-members').textContent = activeMembers;
  document.getElementById('stat-expired-members').textContent = expiredOrExpiring;
  document.getElementById('stat-total-revenue').textContent = `₹${totalRevenue.toLocaleString()}`;
  document.getElementById('stat-today-attendance').textContent = todayAttendance;
  document.getElementById('stat-pending-fees').textContent = `₹${pendingFeesAmount.toLocaleString()} (${pendingFeesCount})`;
  document.getElementById('stat-trainers-count').textContent = trainers.length;

  const alertBox = document.getElementById('expiring-alert-box');
  const alertTbody = document.getElementById('expiring-members-tbody');
  if (expiringAlertMembers.length > 0) {
    alertBox.classList.remove('hidden');
    alertTbody.innerHTML = expiringAlertMembers.map(m => `
      <tr>
        <td><strong>${m.code || m.id}</strong></td>
        <td>${m.name}</td>
        <td>${m.phone}</td>
        <td>${m.plan}</td>
        <td>${m.expiryDate}</td>
        <td><span class="badge ${m.statusObj.badgeClass}">${m.statusObj.label}</span></td>
        <td>
          <button type="button" class="btn btn-xs btn-primary btn-renew-quick" data-id="${m.id}" data-name="${m.name}">Renew Plan</button>
        </td>
      </tr>
    `).join('');

    alertTbody.querySelectorAll('.btn-renew-quick').forEach(btn => {
      btn.addEventListener('click', () => openPaymentModal(btn.dataset.id));
    });
  } else {
    alertBox.classList.add('hidden');
  }
}

function renderMembersTable() {
  const tbody = document.getElementById('members-tbody');
  if (!tbody) return;

  const searchQuery = document.getElementById('member-search').value.toLowerCase().trim();
  const statusFilter = document.getElementById('filter-status').value;
  const planFilter = document.getElementById('filter-plan').value;

  const trainersMap = {};
  service.localData.trainers.forEach(t => { trainersMap[t.id] = t.name; });

  let members = service.localData.members.filter(m => {
    const statusObj = service.getMemberStatus(m);
    const matchesSearch = m.name.toLowerCase().includes(searchQuery) ||
                          (m.code && m.code.toLowerCase().includes(searchQuery)) ||
                          m.id.toLowerCase().includes(searchQuery) ||
                          m.phone.includes(searchQuery);

    const matchesPlan = planFilter === 'ALL' || m.plan === planFilter;

    let matchesStatus = true;
    if (statusFilter === 'ACTIVE') matchesStatus = statusObj.status === 'ACTIVE';
    else if (statusFilter === 'EXPIRING') matchesStatus = statusObj.status === 'EXPIRING';
    else if (statusFilter === 'EXPIRED') matchesStatus = statusObj.status === 'EXPIRED';
    else if (statusFilter === 'PENDING') matchesStatus = m.feeStatus === 'Pending';

    return matchesSearch && matchesPlan && matchesStatus;
  });

  if (members.length === 0) {
    tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; color: var(--text-muted); padding:2rem;">No members match the selected search & filter criteria.</td></tr>';
    return;
  }

  tbody.innerHTML = members.map(m => {
    const statusObj = service.getMemberStatus(m);
    const trainerName = trainersMap[m.trainerId] || 'Unassigned';
    return `
      <tr>
        <td><strong>${m.code || m.id}</strong></td>
        <td><strong>${m.name}</strong></td>
        <td>${m.phone}</td>
        <td>${m.plan}</td>
        <td>${m.startDate}</td>
        <td>${m.expiryDate}</td>
        <td><span class="badge ${statusObj.badgeClass}">${statusObj.label}</span></td>
        <td><span class="badge ${m.feeStatus === 'Paid' ? 'badge-paid' : 'badge-pending'}">${m.feeStatus}</span></td>
        <td>${trainerName}</td>
        <td>
          <div class="action-btns">
            <button type="button" class="btn btn-xs btn-outline btn-view-profile" data-id="${m.id}" title="View Profile">👁️</button>
            <button type="button" class="btn btn-xs btn-accent btn-pay" data-id="${m.id}" title="Record Fee / Renew">💳</button>
            <button type="button" class="btn btn-xs btn-outline btn-edit-mem" data-id="${m.id}" title="Edit Member">✏️</button>
            <button type="button" class="btn btn-xs btn-danger btn-del-mem" data-id="${m.id}" title="Delete Member">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('.btn-view-profile').forEach(btn => btn.addEventListener('click', () => openProfileModal(btn.dataset.id)));
  tbody.querySelectorAll('.btn-pay').forEach(btn => btn.addEventListener('click', () => openPaymentModal(btn.dataset.id)));
  tbody.querySelectorAll('.btn-edit-mem').forEach(btn => btn.addEventListener('click', () => openEditMemberModal(btn.dataset.id)));
  tbody.querySelectorAll('.btn-del-mem').forEach(btn => btn.addEventListener('click', async () => {
    if (confirm('Are you sure you want to delete this member?')) {
      await service.deleteMember(btn.dataset.id);
      showToast('Member deleted.');
      refreshAll();
    }
  }));
}

function renderPaymentsTable() {
  const tbody = document.getElementById('payments-tbody');
  if (!tbody) return;
  const payments = service.localData.payments;

  if (payments.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding:2rem;">No fee collection records found.</td></tr>';
    return;
  }

  tbody.innerHTML = payments.map(p => `
    <tr>
      <td><strong>${p.receiptNo || p.id}</strong></td>
      <td>${p.date}</td>
      <td>${p.memberName}</td>
      <td>${p.type}</td>
      <td><strong style="color: var(--accent-light);">₹${Number(p.amount).toLocaleString()}</strong></td>
      <td>${p.mode}</td>
      <td>
        <button type="button" class="btn btn-xs btn-outline btn-view-receipt" data-id="${p.id}">View Receipt</button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.btn-view-receipt').forEach(btn => {
    btn.addEventListener('click', () => showReceiptModal(btn.dataset.id));
  });
}

function renderAttendanceTable() {
  const tbody = document.getElementById('admin-attendance-tbody');
  if (!tbody) return;
  const attendance = service.localData.attendance;

  if (attendance.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding:2rem;">No attendance records logged yet.</td></tr>';
    return;
  }

  tbody.innerHTML = attendance.map(a => `
    <tr>
      <td><strong>${a.memberId}</strong></td>
      <td>${a.memberName}</td>
      <td>${a.date}</td>
      <td>${a.checkIn}</td>
      <td>${a.checkOut}</td>
      <td>${a.duration ? a.duration + ' mins' : 'In Progress'}</td>
      <td><span class="badge ${a.status === 'Completed' ? 'badge-active' : 'badge-expiring'}">${a.status}</span></td>
    </tr>
  `).join('');
}

function renderAdminTrainers() {
  const grid = document.getElementById('admin-trainers-grid');
  if (!grid) return;
  const trainers = service.localData.trainers;
  const members = service.localData.members;

  grid.innerHTML = trainers.map(t => {
    const assignedCount = members.filter(m => m.trainerId === t.id).length;
    return `
      <div class="glass glass-card trainer-card">
        <div class="trainer-avatar">${t.avatar || '🏋️'}</div>
        <h4>${t.name}</h4>
        <p class="trainer-role">${t.role}</p>
        <p style="margin-bottom: 0.5rem;">📞 ${t.phone || 'N/A'}</p>
        <p style="color: var(--accent-light); font-weight: 600;">Assigned Members: ${assignedCount}</p>
      </div>
    `;
  }).join('');
}

async function refreshAll() {
  await service.fetchTrainers();
  await service.fetchMembers();
  await service.fetchPayments();
  await service.fetchAttendance();

  renderPublicPlans();
  renderPublicTrainers();
  populateTrainerSelects();
  populateMemberSelects();
  renderDashboardStats();
  renderMembersTable();
  renderPaymentsTable();
  renderAttendanceTable();
  renderAdminTrainers();
}

// MODAL CONTROLLERS
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.target.closest('.modal-backdrop').classList.add('hidden');
  });
});

function openProfileModal(memberId) {
  const member = service.localData.members.find(m => m.id === memberId);
  if (!member) return;
  const statusObj = service.getMemberStatus(member);
  const trainer = service.localData.trainers.find(t => t.id === member.trainerId);
  const memberPayments = service.localData.payments.filter(p => p.memberId === memberId);
  const memberAttendance = service.localData.attendance.filter(a => a.memberId === memberId);

  const container = document.getElementById('profile-content');
  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; border-bottom:1px solid var(--border); padding-bottom:1rem;">
      <div>
        <h3 style="font-family: var(--font-display); font-size:1.5rem;">${member.name}</h3>
        <p style="color: var(--text-muted); font-size:0.9rem;">Member ID: <strong>${member.code || member.id}</strong> · Joined: ${member.joinDate}</p>
      </div>
      <span class="badge ${statusObj.badgeClass}" style="font-size:0.85rem; padding:0.4rem 0.8rem;">${statusObj.label}</span>
    </div>

    <div class="grid-2" style="margin-bottom: 1.5rem;">
      <div class="glass glass-card" style="padding:1rem;">
        <h4 style="color:var(--accent-light); margin-bottom:0.5rem;">Plan & Membership Info</h4>
        <p><strong>Plan:</strong> ${member.plan}</p>
        <p><strong>Start Date:</strong> ${member.startDate}</p>
        <p><strong>Expiry Date:</strong> ${member.expiryDate}</p>
        <p><strong>Days Remaining:</strong> ${statusObj.daysLeft > 0 ? statusObj.daysLeft + ' days' : 'Expired'}</p>
        <p><strong>Fee Status:</strong> <span class="badge ${member.feeStatus === 'Paid' ? 'badge-paid' : 'badge-pending'}">${member.feeStatus}</span></p>
      </div>

      <div class="glass glass-card" style="padding:1rem;">
        <h4 style="color:var(--accent-light); margin-bottom:0.5rem;">Personal & Trainer Details</h4>
        <p><strong>Mobile:</strong> ${member.phone}</p>
        <p><strong>Email:</strong> ${member.email || 'N/A'}</p>
        <p><strong>Fitness Goal:</strong> ${member.goal || 'General Fitness'}</p>
        <p><strong>Assigned Trainer:</strong> ${trainer ? trainer.name + ' (' + trainer.role + ')' : 'None'}</p>
      </div>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="margin-bottom:0.5rem;">Payment History</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Receipt</th><th>Date</th><th>Type</th><th>Amount</th><th>Mode</th></tr></thead>
          <tbody>
            ${memberPayments.length > 0 ? memberPayments.map(p => `
              <tr><td>${p.receiptNo || p.id}</td><td>${p.date}</td><td>${p.type}</td><td>₹${p.amount}</td><td>${p.mode}</td></tr>
            `).join('') : '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No payments recorded yet.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="margin-bottom:0.5rem;">Recent Attendance Logs</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Date</th><th>Check-In</th><th>Check-Out</th><th>Duration</th></tr></thead>
          <tbody>
            ${memberAttendance.length > 0 ? memberAttendance.map(a => `
              <tr><td>${a.date}</td><td>${a.checkIn}</td><td>${a.checkOut}</td><td>${a.duration ? a.duration + ' mins' : 'Active'}</td></tr>
            `).join('') : '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">No attendance records found.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>

    <div style="display:flex; gap:0.5rem; justify-content:flex-end;">
      <button type="button" class="btn btn-accent btn-profile-renew" data-id="${member.id}">Renew / Collect Fee</button>
    </div>
  `;

  container.querySelector('.btn-profile-renew')?.addEventListener('click', () => {
    closeModal('modal-member-profile');
    openPaymentModal(member.id);
  });

  openModal('modal-member-profile');
}

function openPaymentModal(memberId = '') {
  populateMemberSelects();
  const select = document.getElementById('pay-member-select');
  if (memberId && select) select.value = memberId;
  openModal('modal-payment');
}

function openEditMemberModal(memberId = '') {
  populateTrainerSelects();
  const title = document.getElementById('modal-member-title');
  const idInput = document.getElementById('edit-mem-id');

  if (memberId) {
    const member = service.localData.members.find(m => m.id === memberId);
    if (!member) return;
    title.textContent = `Edit Member — ${member.code || member.id}`;
    idInput.value = member.id;
    document.getElementById('edit-mem-name').value = member.name;
    document.getElementById('edit-mem-phone').value = member.phone;
    document.getElementById('edit-mem-email').value = member.email || '';
    document.getElementById('edit-mem-plan').value = member.plan;
    document.getElementById('edit-mem-trainer').value = member.trainerId || '';
    document.getElementById('edit-mem-start').value = member.startDate;
    document.getElementById('edit-mem-expiry').value = member.expiryDate;
    document.getElementById('edit-mem-fee-status').value = member.feeStatus;
  } else {
    title.textContent = 'Register New Member (Admin)';
    idInput.value = '';
    document.getElementById('form-edit-member').reset();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('edit-mem-start').value = today;
  }
  openModal('modal-edit-member');
}

function showReceiptModal(receiptId) {
  const payment = service.localData.payments.find(p => p.id === receiptId || p.receiptNo === receiptId);
  if (!payment) return;

  const container = document.getElementById('receipt-details');
  container.innerHTML = `
    <div class="receipt-row"><span>Receipt ID:</span><strong>${payment.receiptNo || payment.id}</strong></div>
    <div class="receipt-row"><span>Date & Time:</span><span>${payment.date}</span></div>
    <div class="receipt-row"><span>Member Name:</span><strong>${payment.memberName}</strong></div>
    <div class="receipt-row"><span>Member ID:</span><span>${payment.memberId}</span></div>
    <div class="receipt-row"><span>Payment Purpose:</span><span>${payment.type}</span></div>
    <div class="receipt-row"><span>Payment Mode:</span><span>${payment.mode}</span></div>
    <div class="receipt-row" style="font-size:1.1rem; font-weight:bold; color:var(--accent-light); margin-top:0.5rem; border-top:1px solid var(--border); padding-top:0.5rem;">
      <span>Amount Paid:</span><span>₹${Number(payment.amount).toLocaleString()}</span>
    </div>
  `;
  openModal('modal-receipt');
}

// EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  refreshAll();

  // BMI Calculator
  document.getElementById('calc-bmi')?.addEventListener('click', () => {
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const height = parseFloat(document.getElementById('bmi-height').value) / 100;
    if (!weight || !height) {
      showToast('Please enter valid weight (kg) and height (cm).');
      return;
    }
    const bmi = (weight / (height * height)).toFixed(1);
    const result = document.getElementById('bmi-result');
    const category = document.getElementById('bmi-category');
    const advice = document.getElementById('bmi-advice');
    document.getElementById('bmi-value').textContent = bmi;

    if (bmi < 18.5) {
      category.textContent = 'Underweight';
      advice.textContent = 'We recommend our Mass Builder diet plan and guided strength training.';
    } else if (bmi < 25) {
      category.textContent = 'Normal Weight';
      advice.textContent = 'Excellent! Maintain your physique with our Balanced Life plan.';
    } else if (bmi < 30) {
      category.textContent = 'Overweight';
      advice.textContent = 'Try our Lean Cut diet program paired with regular HIIT workouts.';
    } else {
      category.textContent = 'Obese';
      advice.textContent = 'We recommend our VIP plan with personal trainer for guided weight loss.';
    }
    result.classList.add('show');
  });

  // Attendance Terminal
  let currentSession = null;
  const checkInBtn = document.getElementById('check-in');
  const checkOutBtn = document.getElementById('check-out');
  const statusText = document.getElementById('attendance-status-text');
  const attIcon = document.getElementById('attendance-icon');

  checkInBtn?.addEventListener('click', async () => {
    const memberSelect = document.getElementById('checkin-member-select');
    const memberId = memberSelect.value;
    if (!memberId) {
      showToast('Please select a member to check in.');
      return;
    }
    const member = service.localData.members.find(m => m.id === memberId);
    if (!member) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    currentSession = { memberId: member.id, memberName: member.name, startTime: new Date(), timeStr };

    await service.recordAttendance(member.id, member.name, timeStr, 'Active', 0, 'checkin');
    await refreshAll();

    statusText.innerHTML = `Status: <strong style="color:var(--accent-light);">Checked In (${member.name})</strong>`;
    attIcon.textContent = '✅';
    checkInBtn.disabled = true;
    checkOutBtn.disabled = false;
    showToast(`Checked in ${member.name}! 💪`);
  });

  checkOutBtn?.addEventListener('click', async () => {
    if (!currentSession) return;
    const now = new Date();
    const duration = Math.max(1, Math.round((now - currentSession.startTime) / 60000));

    await service.recordAttendance(currentSession.memberId, currentSession.memberName, currentSession.timeStr, now.toLocaleTimeString(), duration, 'checkout');
    await refreshAll();

    statusText.innerHTML = 'Status: <strong>Ready for Check-In</strong>';
    attIcon.textContent = '⏸️';
    checkInBtn.disabled = false;
    checkOutBtn.disabled = true;
    showToast(`Workout complete for ${currentSession.memberName}! Duration: ${duration} mins.`);
    currentSession = null;
  });

  // Member Registration Form
  document.getElementById('membership-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('mem-name').value;
    const phone = document.getElementById('mem-phone').value;
    const email = document.getElementById('mem-email').value;
    const plan = document.getElementById('mem-plan').value;
    const durationMonths = parseInt(document.getElementById('mem-duration').value);
    const trainerId = document.getElementById('mem-trainer').value;
    const feeStatus = document.getElementById('mem-payment-status').value;

    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const expiry = new Date(today);
    expiry.setMonth(expiry.getMonth() + durationMonths);
    const expiryDate = expiry.toISOString().split('T')[0];

    const member = await service.addMember({
      name, phone, email, plan, startDate, expiryDate, feeStatus, trainerId, goal: 'General Fitness'
    });

    if (feeStatus === 'Paid') {
      const price = plan === 'Annual Elite' ? 19999 : plan === 'VIP' ? 2999 : plan === 'Premium' ? 1999 : 999;
      await service.recordPayment({
        memberId: member.id,
        memberName: member.name,
        amount: price * (plan === 'Annual Elite' ? 1 : durationMonths),
        type: 'New Membership',
        mode: 'UPI',
        extendMonths: 0
      });
    }

    showToast(`🎉 Registration Successful! Member ID: ${member.code || member.id}`);
    e.target.reset();
    await refreshAll();
  });

  // Admin Login Handler with backend authentication
  document.getElementById('btn-toggle-admin')?.addEventListener('click', () => {
    if (isAdminLoggedIn) {
      localStorage.removeItem(AUTH_KEY);
      checkAuth();
      showToast('Admin Logged Out.');
    } else {
      openModal('modal-login');
    }
  });

  document.getElementById('btn-logout')?.addEventListener('click', () => {
    localStorage.removeItem(AUTH_KEY);
    checkAuth();
    showToast('Admin Logged Out.');
  });

  document.getElementById('form-admin-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;

    try {
      const res = await fetch('/api/gym/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      if (res.ok) {
        localStorage.setItem(AUTH_KEY, 'true');
        checkAuth();
        closeModal('modal-login');
        showToast('Welcome Admin!');
        document.getElementById('admin-portal')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } catch (err) {}

    // Fallback verification
    if (email === 'admin@fitzone.com' && pass === 'admin123') {
      localStorage.setItem(AUTH_KEY, 'true');
      checkAuth();
      closeModal('modal-login');
      showToast('Welcome Admin!');
      document.getElementById('admin-portal')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      showToast('Invalid credentials! Check email & password.');
    }
  });

  document.getElementById('hero-admin-demo')?.addEventListener('click', () => {
    localStorage.setItem(AUTH_KEY, 'true');
    checkAuth();
    showToast('Admin Dashboard Unlocked!');
    document.getElementById('admin-portal')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Admin Action Handlers
  document.getElementById('btn-admin-add-member')?.addEventListener('click', () => openEditMemberModal(''));
  document.getElementById('btn-quick-add-member')?.addEventListener('click', () => openEditMemberModal(''));
  document.getElementById('btn-admin-collect-fee')?.addEventListener('click', () => openPaymentModal(''));
  document.getElementById('btn-quick-payment')?.addEventListener('click', () => openPaymentModal(''));
  document.getElementById('btn-modal-record-payment')?.addEventListener('click', () => openPaymentModal(''));
  document.getElementById('btn-modal-add-trainer')?.addEventListener('click', () => openModal('modal-trainer'));

  document.getElementById('btn-reset-db')?.addEventListener('click', async () => {
    if (confirm('Reset database to original seed state?')) {
      service.resetLocal();
      showToast('Database reset to seed state.');
      await refreshAll();
    }
  });

  // Filters
  document.getElementById('member-search')?.addEventListener('input', renderMembersTable);
  document.getElementById('filter-status')?.addEventListener('change', renderMembersTable);
  document.getElementById('filter-plan')?.addEventListener('change', renderMembersTable);

  // Tabs
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // Save / Edit Member
  document.getElementById('form-edit-member')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-mem-id').value;
    const name = document.getElementById('edit-mem-name').value;
    const phone = document.getElementById('edit-mem-phone').value;
    const email = document.getElementById('edit-mem-email').value;
    const plan = document.getElementById('edit-mem-plan').value;
    const trainerId = document.getElementById('edit-mem-trainer').value;
    const startDate = document.getElementById('edit-mem-start').value;
    const expiryDate = document.getElementById('edit-mem-expiry').value;
    const feeStatus = document.getElementById('edit-mem-fee-status').value;

    if (id) {
      await service.updateMember(id, { name, phone, email, plan, trainerId, startDate, expiryDate, feeStatus });
      showToast(`Member updated.`);
    } else {
      await service.addMember({ name, phone, email, plan, trainerId, startDate, expiryDate, feeStatus });
      showToast('New Member Added.');
    }

    closeModal('modal-edit-member');
    await refreshAll();
  });

  // Record Payment
  document.getElementById('form-record-payment')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const memberId = document.getElementById('pay-member-select').value;
    const amount = Number(document.getElementById('pay-amount').value);
    const type = document.getElementById('pay-type').value;
    const mode = document.getElementById('pay-mode').value;
    const extendMonths = parseInt(document.getElementById('pay-extend-months').value);

    const member = service.localData.members.find(m => m.id === memberId);
    if (!member) {
      showToast('Select a valid member.');
      return;
    }

    const payment = await service.recordPayment({
      memberId: member.id,
      memberName: member.name,
      amount,
      type,
      mode,
      extendMonths
    });

    closeModal('modal-payment');
    await refreshAll();
    showReceiptModal(payment.id || payment.receiptNo);
    showToast(`Payment of ₹${amount} recorded.`);
  });

  // Add Trainer
  document.getElementById('form-add-trainer')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('trainer-name').value;
    const role = document.getElementById('trainer-role').value;
    const phone = document.getElementById('trainer-phone').value;

    await service.addTrainer({ name, role, phone });
    closeModal('modal-trainer');
    await refreshAll();
    showToast(`Trainer ${name} added.`);
    e.target.reset();
  });

  // WhatsApp Join
  document.getElementById('wa-join')?.addEventListener('click', () => {
    const name = document.getElementById('mem-name').value || 'Member';
    const phone = document.getElementById('mem-phone').value || '';
    const plan = document.getElementById('mem-plan').value || 'Premium';
    openWhatsApp(`Hello FitZone Gym, I want to register as a member!\n\nName: ${name}\nMobile: ${phone}\nPlan: ${plan}`);
  });
});
