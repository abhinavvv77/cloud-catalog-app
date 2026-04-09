// CloudApp Catalog Intelligence - Main Application

// Mock Data - Cloud Services
const cloudServices = [
  {
    id: 'aws-ec2',
    name: 'EC2',
    provider: 'aws',
    providerName: 'Amazon Web Services',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Secure and resizable compute capacity in the cloud. Launch applications when needed without upfront commitments.',
    features: ['Auto Scaling', 'Elastic Load Balancing', 'Multiple instance types', 'Spot instances', 'Dedicated hosts'],
    pricing: { hourly: 6.99, monthly: 5102.16 },
    rating: 4.8,
    deployments: 15420,
    uptime: '99.99%',
    regions: 26,
    tags: ['vm', 'iaas', 'elastic'],
    icon: 'server'
  },
  {
    id: 'aws-lambda',
    name: 'Lambda',
    provider: 'aws',
    providerName: 'Amazon Web Services',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Run code without thinking about servers. Pay only for the compute time you consume.',
    features: ['Serverless', 'Automatic scaling', 'Subsecond metering', 'Multiple language support', 'Event-driven'],
    pricing: { hourly: 0, monthly: 0, request: 16.80 },
    rating: 4.9,
    deployments: 23100,
    uptime: '99.95%',
    regions: 26,
    tags: ['serverless', 'faas', 'event-driven'],
    icon: 'zap'
  },
  {
    id: 'aws-rds',
    name: 'RDS',
    provider: 'aws',
    providerName: 'Amazon Web Services',
    category: 'database',
    categoryName: 'Database',
    description: 'Managed relational database service for MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server.',
    features: ['Automated backups', 'Multi-AZ deployment', 'Read replicas', 'Encryption at rest', 'Monitoring'],
    pricing: { hourly: 5.71, monthly: 4169.76 },
    rating: 4.7,
    deployments: 18900,
    uptime: '99.95%',
    regions: 24,
    tags: ['sql', 'managed', 'relational'],
    icon: 'database'
  },
  {
    id: 'aws-s3',
    name: 'S3',
    provider: 'aws',
    providerName: 'Amazon Web Services',
    category: 'storage',
    categoryName: 'Storage',
    description: 'Object storage built to retrieve any amount of data from anywhere.',
    features: ['Unlimited storage', '99.999999999% durability', 'Lifecycle management', 'Cross-region replication', 'Event notifications'],
    pricing: { hourly: 0, monthly: 1932, perGB: 1.93 },
    rating: 4.9,
    deployments: 45200,
    uptime: '99.99%',
    regions: 28,
    tags: ['object-storage', 'unlimited', 'durable'],
    icon: 'hard-drive'
  },
  {
    id: 'azure-vm',
    name: 'Virtual Machines',
    provider: 'azure',
    providerName: 'Microsoft Azure',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Linux and Windows virtual machines for any workload.',
    features: ['Hybrid benefit', 'Spot pricing', 'Custom images', 'Availability sets', 'Proximity placement'],
    pricing: { hourly: 6.47, monthly: 4721.64 },
    rating: 4.6,
    deployments: 12300,
    uptime: '99.95%',
    regions: 60,
    tags: ['vm', 'iaas', 'hybrid'],
    icon: 'monitor'
  },
  {
    id: 'azure-functions',
    name: 'Functions',
    provider: 'azure',
    providerName: 'Microsoft Azure',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Event-driven serverless compute platform for scalable apps.',
    features: ['Serverless', 'Multiple triggers', 'Durable functions', 'Premium plan', 'Kubernetes integration'],
    pricing: { hourly: 0, monthly: 0, request: 16.80 },
    rating: 4.7,
    deployments: 15600,
    uptime: '99.95%',
    regions: 50,
    tags: ['serverless', 'faas', 'event-driven'],
    icon: 'zap'
  },
  {
    id: 'azure-sql',
    name: 'SQL Database',
    provider: 'azure',
    providerName: 'Microsoft Azure',
    category: 'database',
    categoryName: 'Database',
    description: 'Managed intelligent SQL in the cloud.',
    features: ['Auto-tuning', 'Serverless compute', 'Hyperscale', 'Elastic pools', 'Advanced security'],
    pricing: { hourly: 6.13, monthly: 4476.36 },
    rating: 4.8,
    deployments: 19800,
    uptime: '99.995%',
    regions: 54,
    tags: ['sql', 'managed', 'intelligent'],
    icon: 'database'
  },
  {
    id: 'gcp-compute',
    name: 'Compute Engine',
    provider: 'gcp',
    providerName: 'Google Cloud Platform',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Scalable, high-performance virtual machines.',
    features: ['Live migration', 'Sustained discounts', 'Custom machine types', 'Preemptible VMs', 'Confidential computing'],
    pricing: { hourly: 5.63, monthly: 4108.44 },
    rating: 4.7,
    deployments: 11200,
    uptime: '99.99%',
    regions: 35,
    tags: ['vm', 'iaas', 'custom'],
    icon: 'server'
  },
  {
    id: 'gcp-run',
    name: 'Cloud Run',
    provider: 'gcp',
    providerName: 'Google Cloud Platform',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Fully managed compute platform for containerized applications.',
    features: ['Serverless containers', 'Automatic scaling', 'Pay-per-use', 'Custom domains', 'Cloud Build integration'],
    pricing: { hourly: 0, monthly: 0, request: 33.60 },
    rating: 4.8,
    deployments: 13400,
    uptime: '99.95%',
    regions: 30,
    tags: ['serverless', 'containers', 'knative'],
    icon: 'container'
  },
  {
    id: 'gcp-bigquery',
    name: 'BigQuery',
    provider: 'gcp',
    providerName: 'Google Cloud Platform',
    category: 'analytics',
    categoryName: 'Analytics',
    description: 'Serverless, highly scalable, and cost-effective multicloud data warehouse.',
    features: ['Petabyte-scale', 'Real-time analytics', 'ML integration', 'Geospatial analysis', 'BI Engine'],
    pricing: { hourly: 0, monthly: 0, perTB: 420.00 },
    rating: 4.9,
    deployments: 9800,
    uptime: '99.99%',
    regions: 28,
    tags: ['data-warehouse', 'analytics', 'serverless'],
    icon: 'bar-chart-3'
  },
  {
    id: 'ibm-vsi',
    name: 'Virtual Server',
    provider: 'ibm',
    providerName: 'IBM Cloud',
    category: 'compute',
    categoryName: 'Compute',
    description: 'Public virtual servers on IBM Cloud.',
    features: ['Multi-zone regions', 'GPU options', 'Bare metal integration', 'VPC support', 'Kubernetes'],
    pricing: { hourly: 7.48, monthly: 5457.48 },
    rating: 4.4,
    deployments: 3400,
    uptime: '99.95%',
    regions: 18,
    tags: ['vm', 'iaas', 'enterprise'],
    icon: 'server'
  },
  {
    id: 'oracle-compute',
    name: 'Compute',
    provider: 'oracle',
    providerName: 'Oracle Cloud',
    category: 'compute',
    categoryName: 'Compute',
    description: 'High performance compute for demanding workloads.',
    features: ['Always Free tier', 'Confidential computing', 'HPC clusters', 'Bare metal', 'GPU clusters'],
    pricing: { hourly: 5.29, monthly: 3863.16 },
    rating: 4.5,
    deployments: 5600,
    uptime: '99.95%',
    regions: 37,
    tags: ['vm', 'iaas', 'hpc'],
    icon: 'server'
  },
  {
    id: 'aws-sagemaker',
    name: 'SageMaker',
    provider: 'aws',
    providerName: 'Amazon Web Services',
    category: 'ml',
    categoryName: 'Machine Learning',
    description: 'Build, train, and deploy machine learning models at scale.',
    features: ['Managed notebooks', 'AutoML', 'Model monitoring', 'Feature store', 'Pipelines'],
    pricing: { hourly: 16.46, monthly: 12018.72 },
    rating: 4.6,
    deployments: 6700,
    uptime: '99.95%',
    regions: 24,
    tags: ['ml', 'ai', 'training'],
    icon: 'brain'
  },
  {
    id: 'azure-ml',
    name: 'Machine Learning',
    provider: 'azure',
    providerName: 'Microsoft Azure',
    category: 'ml',
    categoryName: 'Machine Learning',
    description: 'Enterprise-grade machine learning service for building and deploying models.',
    features: ['Designer', 'AutoML', 'Responsible AI', 'MLOps', 'Open datasets'],
    pricing: { hourly: 15.29, monthly: 11160.24 },
    rating: 4.5,
    deployments: 5200,
    uptime: '99.95%',
    regions: 40,
    tags: ['ml', 'ai', 'enterprise'],
    icon: 'brain'
  },
  {
    id: 'gcp-vertex',
    name: 'Vertex AI',
    provider: 'gcp',
    providerName: 'Google Cloud Platform',
    category: 'ml',
    categoryName: 'Machine Learning',
    description: 'Unified AI platform for building, deploying, and scaling ML models.',
    features: ['Unified platform', 'AutoML', 'Custom training', 'Model registry', 'Feature store'],
    pricing: { hourly: 13.86, monthly: 10117.80 },
    rating: 4.7,
    deployments: 4100,
    uptime: '99.95%',
    regions: 25,
    tags: ['ml', 'ai', 'unified'],
    icon: 'brain'
  }
];

// Mock Deployments Data
const deployments = [
  {
    id: 'dep-001',
    serviceId: 'aws-ec2',
    serviceName: 'EC2',
    provider: 'aws',
    region: 'us-east-1',
    status: 'running',
    cost: 5102.16,
    uptime: '99.99%',
    created: '2024-01-15'
  },
  {
    id: 'dep-002',
    serviceId: 'aws-rds',
    serviceName: 'RDS',
    provider: 'aws',
    region: 'us-west-2',
    status: 'running',
    cost: 4169.76,
    uptime: '99.95%',
    created: '2024-01-20'
  },
  {
    id: 'dep-003',
    serviceId: 'azure-vm',
    serviceName: 'Virtual Machines',
    provider: 'azure',
    region: 'eastus',
    status: 'running',
    cost: 4721.64,
    uptime: '99.95%',
    created: '2024-02-01'
  },
  {
    id: 'dep-004',
    serviceId: 'gcp-compute',
    serviceName: 'Compute Engine',
    provider: 'gcp',
    region: 'us-central1',
    status: 'pending',
    cost: 4108.44,
    uptime: '-',
    created: '2024-02-10'
  },
  {
    id: 'dep-005',
    serviceId: 'aws-lambda',
    serviceName: 'Lambda',
    provider: 'aws',
    region: 'eu-west-1',
    status: 'running',
    cost: 1050.00,
    uptime: '99.95%',
    created: '2024-02-05'
  },
  {
    id: 'dep-006',
    serviceId: 'azure-sql',
    serviceName: 'SQL Database',
    provider: 'azure',
    region: 'westeurope',
    status: 'failed',
    cost: 0,
    uptime: '-',
    created: '2024-02-08'
  }
];

// Optimization Recommendations
const optimizationRecommendations = [
  {
    id: 'opt-001',
    title: 'Switch to Reserved Instances',
    description: 'Your EC2 instances have consistent usage. Reserved Instances can save 30-40%.',
    savings: 15162.00,
    difficulty: 'easy',
    provider: 'aws'
  },
  {
    id: 'opt-002',
    title: 'Enable S3 Intelligent-Tiering',
    description: 'Automatically move infrequently accessed data to lower-cost tiers.',
    savings: 7156.80,
    difficulty: 'easy',
    provider: 'aws'
  },
  {
    id: 'opt-003',
    title: 'Use Spot Instances for Batch Workloads',
    description: 'Your ML training jobs can use Spot Instances for up to 90% savings.',
    savings: 35280.00,
    difficulty: 'medium',
    provider: 'aws'
  },
  {
    id: 'opt-004',
    title: 'Right-size overprovisioned VMs',
    description: 'Your Azure VMs are utilizing only 25% CPU on average.',
    savings: 13129.20,
    difficulty: 'medium',
    provider: 'azure'
  },
  {
    id: 'opt-005',
    title: 'Enable GCP Sustained Use Discounts',
    description: 'Your Compute Engine instances qualify for automatic discounts.',
    savings: 6115.20,
    difficulty: 'easy',
    provider: 'gcp'
  }
];

// Application State
// Budget set to 840000 (= $10,000 * 84) so all services show by default
const state = {
  currentPage: 'catalog',
  filters: {
    providers: [],
    categories: [],
    search: '',
    budget: 840000
  },
  wizard: {
    step: 1,
    workload: null,
    scale: null,
    requirements: []
  },
  view: 'grid',
  selectedService: null
};

// Categories
const categories = [
  { id: 'compute', name: 'Compute', icon: 'server' },
  { id: 'database', name: 'Database', icon: 'database' },
  { id: 'storage', name: 'Storage', icon: 'hard-drive' },
  { id: 'ml', name: 'Machine Learning', icon: 'brain' },
  { id: 'analytics', name: 'Analytics', icon: 'bar-chart-3' }
];

// Provider Colors
const providerColors = {
  aws: 'bg-cloud-aws',
  azure: 'bg-cloud-azure',
  gcp: 'bg-cloud-gcp',
  ibm: 'bg-cloud-ibm',
  oracle: 'bg-cloud-oracle'
};

// Initialize App
function init() {
  renderCategoryFilters();
  renderServices();
  renderDeployments();
  renderOptimizationRecommendations();
  updateServiceCount();
  setupEventListeners();
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Wizard requirement checkboxes
  document.querySelectorAll('.wizard-step[data-step="3"] input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.checked) {
        state.wizard.requirements.push(e.target.value);
      } else {
        state.wizard.requirements = state.wizard.requirements.filter(r => r !== e.target.value);
      }
    });
  });
}

// Navigation
function navigate(page) {
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.add('hidden');
  });
  
  const targetPage = document.getElementById(`page-${page}`);
  if (targetPage) {
    targetPage.classList.remove('hidden');
  }
  
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('text-primary-600');
    link.classList.add('text-slate-600');
  });
  
  const activeLink = document.querySelector(`[data-page="${page}"]`);
  if (activeLink) {
    activeLink.classList.remove('text-slate-600');
    activeLink.classList.add('text-primary-600');
  }
  
  state.currentPage = page;
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Render Category Filters
function renderCategoryFilters() {
  const container = document.getElementById('categoryFilters');
  if (!container) return;
  
  container.innerHTML = categories.map(cat => `
    <label class="flex items-center space-x-3 cursor-pointer group">
      <input type="checkbox" class="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" 
        value="${cat.id}" onchange="app.toggleCategory('${cat.id}')">
      <span class="group-hover:text-primary-600 transition-colors">${cat.name}</span>
    </label>
  `).join('');
}

// Render Services
function renderServices() {
  const container = document.getElementById('servicesGrid');
  if (!container) return;
  
  let filtered = cloudServices.filter(service => {
    if (state.filters.providers.length > 0 && !state.filters.providers.includes(service.provider)) {
      return false;
    }
    if (state.filters.categories.length > 0 && !state.filters.categories.includes(service.category)) {
      return false;
    }
    if (state.filters.search) {
      const searchLower = state.filters.search.toLowerCase();
      const matches = service.name.toLowerCase().includes(searchLower) ||
        service.description.toLowerCase().includes(searchLower) ||
        service.tags.some(tag => tag.toLowerCase().includes(searchLower));
      if (!matches) return false;
    }
    if (service.pricing.monthly > state.filters.budget) {
      return false;
    }
    return true;
  });
  
  const sortSelect = document.querySelector('select[onchange="app.sortServices(this.value)"]');
  const sortValue = sortSelect ? sortSelect.value : 'popular';
  
  switch(sortValue) {
    case 'price-low':
      filtered.sort((a, b) => a.pricing.monthly - b.pricing.monthly);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.pricing.monthly - a.pricing.monthly);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      filtered.sort((a, b) => b.deployments - a.deployments);
  }
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12">
        <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i data-lucide="search-x" class="w-8 h-8 text-slate-400"></i>
        </div>
        <h3 class="text-lg font-semibold text-slate-900 mb-2">No services found</h3>
        <p class="text-slate-500">Try adjusting your filters or search terms</p>
      </div>
    `;
  } else {
    container.innerHTML = filtered.map(service => renderServiceCard(service)).join('');
  }
  
  updateServiceCount();
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Render Service Card
function renderServiceCard(service) {
  const providerClass = `provider-badge-${service.provider}`;
  const priceDisplay = service.pricing.monthly > 0 
    ? `&#8377;${service.pricing.monthly.toFixed(2)}/mo`
    : 'Pay-per-use';
  
  return `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 card-hover cursor-pointer" onclick="app.openServiceModal('${service.id}')">
      <div class="flex items-start justify-between mb-4">
        <div class="flex items-center space-x-3">
          <div class="w-12 h-12 ${providerClass} rounded-xl flex items-center justify-center">
            <i data-lucide="${service.icon}" class="w-6 h-6 text-white"></i>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">${service.name}</h3>
            <p class="text-sm text-slate-500">${service.providerName}</p>
          </div>
        </div>
        <span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">${service.categoryName}</span>
      </div>
      
      <p class="text-slate-600 text-sm mb-4 line-clamp-2">${service.description}</p>
      
      <div class="flex items-center space-x-4 mb-4 text-sm">
        <div class="flex items-center space-x-1">
          <i data-lucide="star" class="w-4 h-4 text-yellow-400 fill-yellow-400"></i>
          <span class="font-semibold">${service.rating}</span>
        </div>
        <div class="flex items-center space-x-1 text-slate-500">
          <i data-lucide="activity" class="w-4 h-4"></i>
          <span>${service.uptime}</span>
        </div>
        <div class="flex items-center space-x-1 text-slate-500">
          <i data-lucide="map-pin" class="w-4 h-4"></i>
          <span>${service.regions} regions</span>
        </div>
      </div>
      
      <div class="flex items-center justify-between pt-4 border-t border-slate-100">
        <div>
          <span class="text-2xl font-bold text-primary-600">${priceDisplay}</span>
          ${service.pricing.hourly > 0 ? `<span class="text-sm text-slate-400 ml-1">&#8377;${service.pricing.hourly}/hr</span>` : ''}
        </div>
        <button class="px-4 py-2 bg-primary-50 hover:bg-primary-100 text-primary-600 rounded-lg font-medium transition-colors">
          View Details
        </button>
      </div>
    </div>
  `;
}

// Update Service Count
function updateServiceCount() {
  const countEl = document.getElementById('serviceCount');
  if (countEl) {
    const visibleCards = document.querySelectorAll('#servicesGrid > div:not(.col-span-full)');
    countEl.textContent = visibleCards.length;
  }
}

// Filter Handlers
function toggleProvider(provider) {
  const index = state.filters.providers.indexOf(provider);
  if (index > -1) {
    state.filters.providers.splice(index, 1);
  } else {
    state.filters.providers.push(provider);
  }
  renderServices();
}

function toggleCategory(category) {
  const index = state.filters.categories.indexOf(category);
  if (index > -1) {
    state.filters.categories.splice(index, 1);
  } else {
    state.filters.categories.push(category);
  }
  renderServices();
}

function handleSearch(value) {
  state.filters.search = value;
  renderServices();
}

function updateBudget(value) {
  state.filters.budget = parseInt(value);
  const budgetValue = document.getElementById('budgetValue');
  if (budgetValue) {
    budgetValue.textContent = '\u20B9' + parseInt(value).toLocaleString('en-IN');
  }
  renderServices();
}

function clearFilters() {
  state.filters = {
    providers: [],
    categories: [],
    search: '',
    budget: 840000
  };
  
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('searchInput').value = '';
  document.querySelector('input[type="range"]').value = 840000;
  document.getElementById('budgetValue').textContent = '\u20B98,40,000';
  
  renderServices();
}

function sortServices(value) {
  renderServices();
}

function setView(view) {
  state.view = view;
  
  document.querySelectorAll('.view-btn').forEach(btn => {
    if (btn.dataset.view === view) {
      btn.classList.add('bg-primary-100', 'text-primary-600');
      btn.classList.remove('text-slate-400');
    } else {
      btn.classList.remove('bg-primary-100', 'text-primary-600');
      btn.classList.add('text-slate-400');
    }
  });
  
  const grid = document.getElementById('servicesGrid');
  if (view === 'list') {
    grid.classList.remove('grid-cols-1', 'md:grid-cols-2', 'xl:grid-cols-3');
    grid.classList.add('grid-cols-1');
  } else {
    grid.classList.add('grid-cols-1', 'md:grid-cols-2', 'xl:grid-cols-3');
  }
}

function loadMore() {
  showToast('Loading more services...');
  setTimeout(() => {
    showToast('All services loaded!');
  }, 1000);
}

// Service Modal
function openServiceModal(serviceId) {
  const service = cloudServices.find(s => s.id === serviceId);
  if (!service) return;
  
  state.selectedService = service;
  
  document.getElementById('modalTitle').textContent = service.name;
  document.getElementById('modalProvider').textContent = service.providerName;
  document.getElementById('modalDescription').textContent = service.description;
  document.getElementById('modalRating').textContent = service.rating;
  document.getElementById('modalDeployments').textContent = service.deployments.toLocaleString();
  document.getElementById('modalUptime').textContent = service.uptime;
  document.getElementById('modalRegions').textContent = service.regions;
  
  const iconContainer = document.getElementById('modalProviderIcon');
  iconContainer.className = `w-12 h-12 rounded-xl flex items-center justify-center provider-badge-${service.provider}`;
  iconContainer.innerHTML = `<i data-lucide="${service.icon}" class="w-6 h-6 text-white"></i>`;
  
  const featuresContainer = document.getElementById('modalFeatures');
  featuresContainer.innerHTML = service.features.map(f => `
    <li class="flex items-center space-x-2 text-slate-600">
      <i data-lucide="check" class="w-4 h-4 text-green-500"></i>
      <span>${f}</span>
    </li>
  `).join('');
  
  const pricingContainer = document.getElementById('modalPricing');
  const tiers = [
    { name: 'On-Demand', price: service.pricing.hourly > 0 ? `&#8377;${service.pricing.hourly}/hr` : 'Free', desc: 'Pay as you go' },
    { name: 'Monthly', price: service.pricing.monthly > 0 ? `&#8377;${service.pricing.monthly.toFixed(2)}` : 'Variable', desc: 'Estimated' },
    { name: 'Reserved', price: service.pricing.monthly > 0 ? `&#8377;${(service.pricing.monthly * 0.6).toFixed(2)}` : 'N/A', desc: '1-year commitment' }
  ];
  
  pricingContainer.innerHTML = tiers.map(tier => `
    <div class="border border-slate-200 rounded-xl p-4 text-center">
      <div class="text-sm text-slate-500 mb-1">${tier.name}</div>
      <div class="text-xl font-bold text-slate-900">${tier.price}</div>
      <div class="text-xs text-slate-400">${tier.desc}</div>
    </div>
  `).join('');
  
  document.getElementById('serviceModal').classList.remove('hidden');
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closeModal() {
  document.getElementById('serviceModal').classList.add('hidden');
  state.selectedService = null;
}

function deployFromModal() {
  closeModal();
  showDeployModal();
  if (state.selectedService) {
    document.getElementById('deployService').value = state.selectedService.id;
  }
}

// Deploy Modal
function showDeployModal() {
  const select = document.getElementById('deployService');
  select.innerHTML = '<option value="">Select a service...</option>' +
    cloudServices.map(s => `<option value="${s.id}">${s.name} (${s.providerName})</option>`).join('');
  document.getElementById('deployModal').classList.remove('hidden');
}

function closeDeployModal() {
  document.getElementById('deployModal').classList.add('hidden');
}

function handleDeploy(e) {
  e.preventDefault();
  
  const serviceId = document.getElementById('deployService').value;
  const region = document.getElementById('deployRegion').value;
  const size = document.getElementById('deploySize').value;
  
  if (!serviceId) {
    showToast('Please select a service');
    return;
  }
  
  const service = cloudServices.find(s => s.id === serviceId);
  
  const newDeployment = {
    id: `dep-${Date.now()}`,
    serviceId: service.id,
    serviceName: service.name,
    provider: service.provider,
    region: region,
    status: 'pending',
    cost: service.pricing.monthly,
    uptime: '-',
    created: new Date().toISOString().split('T')[0]
  };
  
  deployments.unshift(newDeployment);
  renderDeployments();
  closeDeployModal();
  showToast(`Deploying ${service.name}...`);
  
  setTimeout(() => {
    newDeployment.status = 'running';
    newDeployment.uptime = '99.95%';
    renderDeployments();
    showToast(`${service.name} deployed successfully!`);
  }, 2000);
}

// Render Deployments
function renderDeployments() {
  const tbody = document.getElementById('deploymentsTable');
  if (!tbody) return;
  
  tbody.innerHTML = deployments.map(dep => {
    const statusColors = {
      running: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      failed: 'bg-red-100 text-red-700'
    };
    
    const providerColors = {
      aws: 'bg-cloud-aws',
      azure: 'bg-cloud-azure',
      gcp: 'bg-cloud-gcp',
      ibm: 'bg-cloud-ibm',
      oracle: 'bg-cloud-oracle'
    };
    
    return `
      <tr class="hover:bg-slate-50">
        <td class="px-6 py-4">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 ${providerColors[dep.provider] || 'bg-slate-400'} rounded-lg flex items-center justify-center">
              <i data-lucide="server" class="w-4 h-4 text-white"></i>
            </div>
            <span class="font-medium text-slate-900">${dep.serviceName}</span>
          </div>
        </td>
        <td class="px-6 py-4 text-slate-600 capitalize">${dep.provider}</td>
        <td class="px-6 py-4 text-slate-600">${dep.region}</td>
        <td class="px-6 py-4">
          <span class="px-3 py-1 rounded-full text-xs font-medium ${statusColors[dep.status]} capitalize">
            ${dep.status}
          </span>
        </td>
        <td class="px-6 py-4 text-slate-600">&#8377;${dep.cost.toFixed(2)}</td>
        <td class="px-6 py-4 text-slate-600">${dep.uptime}</td>
        <td class="px-6 py-4">
          <div class="flex items-center space-x-2">
            <button class="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-primary-600 transition-colors" onclick="app.restartDeployment('${dep.id}')">
              <i data-lucide="refresh-cw" class="w-4 h-4"></i>
            </button>
            <button class="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-600 transition-colors" onclick="app.deleteDeployment('${dep.id}')">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function restartDeployment(id) {
  const dep = deployments.find(d => d.id === id);
  if (dep) {
    dep.status = 'pending';
    renderDeployments();
    showToast(`Restarting ${dep.serviceName}...`);
    setTimeout(() => {
      dep.status = 'running';
      renderDeployments();
      showToast(`${dep.serviceName} restarted!`);
    }, 1500);
  }
}

function deleteDeployment(id) {
  const index = deployments.findIndex(d => d.id === id);
  if (index > -1) {
    const dep = deployments[index];
    deployments.splice(index, 1);
    renderDeployments();
    showToast(`${dep.serviceName} deleted`);
  }
}

// Wizard Functions
function selectWorkload(type) {
  state.wizard.workload = type;
  nextStep();
}

function selectScale(scale) {
  state.wizard.scale = scale;
  nextStep();
}

function nextStep() {
  if (state.wizard.step < 4) {
    state.wizard.step++;
    updateWizardUI();
  } else {
    generateRecommendations();
  }
}

function prevStep() {
  if (state.wizard.step > 1) {
    state.wizard.step--;
    updateWizardUI();
  }
}

function updateWizardUI() {
  document.getElementById('currentStep').textContent = state.wizard.step;
  document.getElementById('progressBar').style.width = `${state.wizard.step * 25}%`;
  
  const titles = ['Workload Type', 'Scale', 'Requirements', 'Results'];
  document.getElementById('stepTitle').textContent = titles[state.wizard.step - 1];
  
  document.querySelectorAll('.wizard-step').forEach(step => {
    step.classList.add('hidden');
  });
  
  const currentStepEl = document.querySelector(`.wizard-step[data-step="${state.wizard.step}"]`);
  if (currentStepEl) {
    currentStepEl.classList.remove('hidden');
  }
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function generateRecommendations() {
  let candidates = cloudServices.filter(s => {
    if (state.wizard.workload === 'web' && s.category === 'compute') return true;
    if (state.wizard.workload === 'database' && s.category === 'database') return true;
    if (state.wizard.workload === 'ml' && s.category === 'ml') return true;
    if (state.wizard.workload === 'analytics' && (s.category === 'analytics' || s.category === 'database')) return true;
    return false;
  });
  
  candidates.sort((a, b) => b.rating - a.rating);
  const topServices = candidates.slice(0, 3);
  
  const container = document.getElementById('recommendationResults');
  container.innerHTML = topServices.map((service, index) => {
    const providerClass = `provider-badge-${service.provider}`;
    const badges = [];
    
    if (index === 0) badges.push('<span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Best Match</span>');
    if (service.pricing.monthly < 4200) badges.push('<span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Cost Effective</span>');
    if (service.rating >= 4.8) badges.push('<span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">Top Rated</span>');
    
    return `
      <div class="border-2 ${index === 0 ? 'border-green-500' : 'border-slate-200'} rounded-2xl p-6">
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center space-x-4">
            <div class="w-14 h-14 ${providerClass} rounded-xl flex items-center justify-center">
              <i data-lucide="${service.icon}" class="w-7 h-7 text-white"></i>
            </div>
            <div>
              <h4 class="text-xl font-bold text-slate-900">${service.name}</h4>
              <p class="text-slate-500">${service.providerName}</p>
            </div>
          </div>
          <div class="flex space-x-2">
            ${badges.join('')}
          </div>
        </div>
        
        <p class="text-slate-600 mb-4">${service.description}</p>
        
        <div class="flex items-center space-x-6 mb-4 text-sm">
          <div class="flex items-center space-x-1">
            <i data-lucide="star" class="w-4 h-4 text-yellow-400 fill-yellow-400"></i>
            <span class="font-semibold">${service.rating}</span>
          </div>
          <div class="flex items-center space-x-1 text-slate-500">
            <i data-lucide="dollar-sign" class="w-4 h-4"></i>
            <span>${service.pricing.monthly > 0 ? '&#8377;' + service.pricing.monthly.toFixed(2) + '/mo' : 'Pay-per-use'}</span>
          </div>
          <div class="flex items-center space-x-1 text-slate-500">
            <i data-lucide="activity" class="w-4 h-4"></i>
            <span>${service.uptime}</span>
          </div>
        </div>
        
        <div class="flex space-x-3">
          <button onclick="app.openServiceModal('${service.id}')" class="flex-1 py-3 border-2 border-slate-200 hover:border-primary-500 rounded-xl font-medium transition-colors">
            View Details
          </button>
          <button onclick="app.quickDeploy('${service.id}')" class="flex-1 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors">
            Deploy Now
          </button>
        </div>
      </div>
    `;
  }).join('');
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function quickDeploy(serviceId) {
  const service = cloudServices.find(s => s.id === serviceId);
  if (!service) return;
  
  const newDeployment = {
    id: `dep-${Date.now()}`,
    serviceId: service.id,
    serviceName: service.name,
    provider: service.provider,
    region: 'us-east-1',
    status: 'pending',
    cost: service.pricing.monthly,
    uptime: '-',
    created: new Date().toISOString().split('T')[0]
  };
  
  deployments.unshift(newDeployment);
  renderDeployments();
  navigate('deployments');
  showToast(`Deploying ${service.name}...`);
  
  setTimeout(() => {
    newDeployment.status = 'running';
    newDeployment.uptime = '99.95%';
    renderDeployments();
    showToast(`${service.name} deployed successfully!`);
  }, 2000);
}

function resetWizard() {
  state.wizard = {
    step: 1,
    workload: null,
    scale: null,
    requirements: []
  };
  updateWizardUI();
}

function saveRecommendations() {
  showToast('Configuration saved successfully!');
}

// Render Optimization Recommendations
function renderOptimizationRecommendations() {
  const container = document.getElementById('optimizationList');
  if (!container) return;
  
  container.innerHTML = optimizationRecommendations.map(opt => {
    const difficultyColors = {
      easy: 'bg-green-100 text-green-700',
      medium: 'bg-yellow-100 text-yellow-700',
      hard: 'bg-red-100 text-red-700'
    };
    
    const providerColors = {
      aws: 'bg-cloud-aws',
      azure: 'bg-cloud-azure',
      gcp: 'bg-cloud-gcp'
    };
    
    return `
      <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-primary-300 transition-colors">
        <div class="flex items-start space-x-4">
          <div class="w-10 h-10 ${providerColors[opt.provider] || 'bg-slate-400'} rounded-lg flex items-center justify-center flex-shrink-0">
            <i data-lucide="trending-down" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <h4 class="font-semibold text-slate-900">${opt.title}</h4>
            <p class="text-sm text-slate-500 mt-1">${opt.description}</p>
            <div class="flex items-center space-x-3 mt-2">
              <span class="px-2 py-1 ${difficultyColors[opt.difficulty]} rounded text-xs font-medium capitalize">
                ${opt.difficulty}
              </span>
              <span class="text-sm text-slate-400 capitalize">${opt.provider}</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-2xl font-bold text-green-600">&#8377;${opt.savings.toFixed(2)}</div>
          <div class="text-sm text-slate-400">monthly savings</div>
          <button onclick="app.applyOptimization('${opt.id}')" class="mt-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors">
            Apply
          </button>
        </div>
      </div>
    `;
  }).join('');
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function applyOptimization(id) {
  const opt = optimizationRecommendations.find(o => o.id === id);
  if (opt) {
    showToast(`Applied: ${opt.title}`);
  }
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  
  toastMessage.textContent = message;
  toast.classList.remove('translate-y-20', 'opacity-0');
  
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3000);
}

// Expose app object globally
const app = {
  navigate,
  toggleProvider,
  toggleCategory,
  handleSearch,
  updateBudget,
  clearFilters,
  sortServices,
  setView,
  loadMore,
  openServiceModal,
  closeModal,
  deployFromModal,
  showDeployModal,
  closeDeployModal,
  handleDeploy,
  restartDeployment,
  deleteDeployment,
  selectWorkload,
  selectScale,
  nextStep,
  prevStep,
  resetWizard,
  saveRecommendations,
  quickDeploy,
  applyOptimization
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);