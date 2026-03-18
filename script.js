async saveConfig() {
    this.saving = true;
    const params = new URLSearchParams(window.location.search);
    const guildId = params.get('guildId');
    const token = params.get('token');

    try {
        await axios.post(`https://honest-demanding-centres-robert.trycloudflare.com/api/save?guildId=${guildId}&token=${token}`, { config: this.config });
        alert('Changes sent successfully!');
    } catch (err) {
        alert('Failed to save changes. Please try again.');
    } finally {
        this.saving = false;
    }
}