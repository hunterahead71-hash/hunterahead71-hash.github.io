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
        tunnelUrl: 'https://honest-demanding-centres-robert.trycloudflare.com',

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
                const response = await axios.get(`${this.tunnelUrl}/api/config?guildId=${guildId}&token=${token}`);
                this.config = response.data.config;
                this.guildName = response.data.guildName;
                this.textChannels = response.data.textChannels;
                this.categories = response.data.categories;
                this.loading = false;
            } catch (err) {
                console.error('Fetch error:', err);
                this.error = 'Failed to load configuration. Make sure the API is running.';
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
                await axios.post(`${this.tunnelUrl}/api/save?guildId=${guildId}&token=${token}`, { config: this.config });
                alert('Changes sent successfully!');
            } catch (err) {
                console.error('Save error:', err);
                alert('Failed to save changes. Please try again.');
            } finally {
                this.saving = false;
            }
        }
    };
}