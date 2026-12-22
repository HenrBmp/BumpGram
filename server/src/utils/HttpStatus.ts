/**
 * Fornece códigos de status HTTP.
 * * Os nomes das constantes estão em português para facilitar a busca, mas as descrições incluem o nome original em inglês e a definição técnica.
 */
const codigos = {
    // --- 1xx: Informativos ---

    /** * 100: Continue.
     * O servidor recebeu os cabeçalhos da requisição e o cliente deve prosseguir para enviar o corpo.
     */
    CONTINUAR: 100,

    /** * 101: Switching Protocols.
     * O servidor aceita a solicitação do cliente para mudar o protocolo (ex: de HTTP para WebSocket).
     */
    MUDANDO_PROTOCOLOS: 101,

    /** * 102: Processing.
     * O servidor recebeu a requisição e está processando-a, mas nenhuma resposta está disponível ainda.
     */
    PROCESSANDO: 102,

    // --- 2xx: Sucesso ---

    /** * 200: OK.
     * A requisição foi bem-sucedida. O resultado real depende do método HTTP.
     */
    OK: 200,

    /** * 201: Created.
     * A requisição foi bem-sucedida e um novo recurso foi criado como resultado.
     */
    CRIADO: 201,

    /** * 202: Accepted.
     * A requisição foi recebida, mas ainda não foi processada (comum em filas assíncronas).
     */
    ACEITO: 202,

    /** * 204: No Content.
     * A requisição foi processada com sucesso, mas o servidor não retorna nenhum corpo de resposta.
     */
    SEM_CONTEUDO: 204,

    /** * 206: Partial Content.
     * Usado quando o cliente solicita apenas uma parte do recurso (comum em streaming de vídeo ou downloads pausáveis).
     */
    CONTEUDO_PARCIAL: 206,

    // --- 3xx: Redirecionamento ---

    /** * 301: Moved Permanently.
     * O recurso solicitado foi movido para uma nova URL permanentemente.
     */
    MOVIDO_PERMANENTEMENTE: 301,

    /** * 302: Found.
     * O recurso foi encontrado, mas está temporariamente em outra URL.
     */
    ENCONTRADO: 302,

    /** * 304: Not Modified.
     * O recurso não mudou desde a última requisição, o cliente pode usar a versão em cache.
     */
    NAO_MODIFICADO: 304,

    /** * 307: Temporary Redirect.
     * O servidor envia o cliente para outra URL, mas exige que o método original (ex: POST) seja mantido.
     */
    REDIRECIONAMENTO_TEMPORARIO: 307,

    /** * 308: Permanent Redirect.
     * Similar ao 301, mas exige que o método HTTP original não seja alterado.
     */
    REDIRECIONAMENTO_PERMANENTE: 308,

    // --- 4xx: Erros do Cliente ---

    /** * 400: Bad Request.
     * O servidor não pode processar a requisição devido a um erro do cliente (ex: sintaxe JSON inválida).
     */
    REQUISICAO_INVALIDA: 400,

    /** * 401: Unauthorized.
     * O cliente deve se autenticar para obter a resposta solicitada.
     */
    NAO_AUTORIZADO: 401,

    /** * 403: Forbidden.
     * O cliente não tem direitos de acesso ao conteúdo, mesmo estando autenticado.
     */
    PROIBIDO: 403,

    /** * 404: Not Found.
     * O servidor não pode encontrar o recurso solicitado.
     */
    NAO_ENCONTRADO: 404,

    /** * 405: Method Not Allowed.
     * O método de requisição é conhecido pelo servidor, mas foi desativado para este recurso.
     */
    METODO_NAO_PERMITIDO: 405,

    /** * 408: Request Timeout.
     * O servidor fechou a conexão porque a requisição demorou muito para ser enviada.
     */
    TEMPO_DE_REQUISICAO_ESGOTADO: 408,

    /** * 409: Conflict.
     * A requisição conflita com o estado atual do servidor (ex: tentativa de criar um usuário que já existe).
     */
    CONFLITO: 409,

    /** * 410: Gone.
     * O recurso solicitado não está mais disponível e não será retornado.
     */
    RECURSO_AUSENTE: 410,

    /** * 413: Payload Too Large.
     * O corpo da requisição é maior do que os limites definidos pelo servidor.
     */
    ENTIDADE_DE_REQUISICAO_MUITO_GRANDE: 413,

    /** * 415: Unsupported Media Type.
     * O formato de dados enviado não é suportado pelo servidor (ex: enviar XML onde se espera JSON).
     */
    TIPO_DE_MIDIA_NAO_SUPORTADO: 415,

    /** * 422: Unprocessable Entity.
     * A requisição está bem formatada, mas contém erros de validação (comum em APIs de formulários).
     */
    ENTIDADE_IMPROCESSAVEL: 422,

    /** * 429: Too Many Requests.
     * O usuário enviou muitas requisições num curto período de tempo (limite de taxa/rate limit).
     */
    MUITAS_REQUISICOES: 429,

    // --- 5xx: Erros do Servidor ---

    /** * 500: Internal Server Error.
     * O servidor encontrou uma situação com a qual não sabe lidar.
     */
    ERRO_INTERNO_DO_SERVIDOR: 500,

    /** * 501: Not Implemented.
     * O servidor não suporta a funcionalidade necessária para completar a requisição.
     */
    NAO_IMPLEMENTADO: 501,

    /** * 502: Bad Gateway.
     * O servidor, agindo como proxy, recebeu uma resposta inválida do servidor de destino.
     */
    FALHA_NO_GATEWAY: 502,

    /** * 503: Service Unavailable.
     * O servidor está em manutenção ou sobrecarregado e não pode responder no momento.
     */
    SERVICO_INDISPONIVEL: 503,

    /** * 504: Gateway Timeout.
     * O servidor proxy não recebeu uma resposta a tempo do servidor de origem.
     */
    TEMPO_LIMITE_DO_GATEWAY_ESGOTADO: 504,
};

Object.freeze(codigos);
export default codigos;
