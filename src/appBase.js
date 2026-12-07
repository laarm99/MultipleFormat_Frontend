// Subruta donde IIS aloja la app: /Dev/DotNet o /DotNet. En desarrollo local es la raiz.
const match = window.location.pathname.match(/^\/(dev\/dotnet|dotnet)(?=\/|$)/i)

export const appBase = match ? match[0] : ''
