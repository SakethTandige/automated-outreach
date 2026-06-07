class ProspeoService {

    async findDecisionMakers(companies) {

        console.log("Finding decision makers...");

        return [
            {
                company: "anthropic.com",
                name: "John Doe",
                title: "CTO",
                linkedin: "https://linkedin.com/in/johndoe"
            },
            {
                company: "cohere.com",
                name: "Jane Smith",
                title: "VP Engineering",
                linkedin: "https://linkedin.com/in/janesmith"
            }
        ];
    }
}

module.exports = new ProspeoService();