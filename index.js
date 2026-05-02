const { createBot, createProvider, createFlow, addKeyword } = require('@builderbot/bot')
const { JsonFileDB: Database } = require('@builderbot/database-json')
const { BaileysProvider: Provider } = require('@builderbot/provider-baileys')

const PORT = process.env.PORT ?? 3008

const welcomeFlow = addKeyword(['hello', 'hi', 'hola'])
    .addAnswer('🙌 Hello! Welcome to this *Chatbot* powered by BuilderBot.')
    .addAnswer('How can I help you today?')

const main = async () => {
    const adapterFlow = createFlow([welcomeFlow])

    const adapterProvider = createProvider(Provider)

    const adapterDB = new Database({ filename: 'db.json' })

    const { httpServer } = await createBot({
        flow: adapterFlow,
        provider: adapterProvider,
        database: adapterDB,
    })

    httpServer(+PORT)
}

main()
