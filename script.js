function ticketDashboard() {
    return {
        loading: true,
        error: null,
        config: null,
        guildName: '',
        textChannels: [],
        categories: [],
        selectedType: 0,
        saving: false,

        async init() {
            await this.fetchConfig();
        },

        async fetchConfig() {
            const params = new URLSearchParams(window.location.search);
            const guildId = params.get('guildId');
            const token = params.get('token');

            if (!guildId || !token) {
                this.error = 'Missing guild ID or token. Please use the link from Discord.';
                this.loading = false;
                return;
            }

            try {
                const response = await axios.get(`/api/config?guildId=${guildId}&token=${token}`);
                this.config = response.data.config;
                this.guildName = response.data.guildName;
                this.textChannels = response.data.textChannels;
                this.categories = response.data.categories;
                this.loading = false;
            } catch (err) {
                if (err.response?.status === 401) {
                    this.error = 'Invalid or expired token. Please run /setup again.';
                } else {
                    this.error = 'Failed to load configuration.';
                }
                this.loading = false;
            }
        },

        addTicketType() {
            this.config.ticketTypes.push({
                name: 'New Type',
                categoryId: '',
                questions: [],
                claimEnabled: true,
                pingRoles: '',
                openingMessage: ''
            });
            this.selectedType = this.config.ticketTypes.length - 1;
        },

        removeTicketType(index) {
            this.config.ticketTypes.splice(index, 1);
            if (this.selectedType >= this.config.ticketTypes.length) {
                this.selectedType = Math.max(0, this.config.ticketTypes.length - 1);
            }
        },

        addQuestion(typeIndex) {
            this.config.ticketTypes[typeIndex].questions.push({
                label: '',
                placeholder: '',
                required: false
            });
        },

        removeQuestion(typeIndex, qIndex) {
            this.config.ticketTypes[typeIndex].questions.splice(qIndex, 1);
        },

        async saveConfig() {
            this.saving = true;
            const params = new URLSearchParams(window.location.search);
            const guildId = params.get('guildId');
            const token = params.get('token');

            try {
                await axios.post(`/api/save?guildId=${guildId}&token=${token}`, { config: this.config });
                alert('Changes sent successfully!');
            } catch (err) {
                alert('Failed to save changes. Please try again.');
            } finally {
                this.saving = false;
            }
        }
    }
}