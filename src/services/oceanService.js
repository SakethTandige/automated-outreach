class OceanService {

    async findSimilarCompanies(domain) {

        console.log(`Finding companies similar to ${domain}`);

        return [
            "anthropic.com",
            "cohere.com",
            "mistral.ai"
        ];
    }
}

module.exports = new OceanService();