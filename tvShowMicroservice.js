const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const tvShowProtoDefinition = protoLoader.loadSync('tvShow.proto', {
  keepCase: true, longs: String, enums: String, defaults: true, oneofs: true,
});
const tvShowProto = grpc.loadPackageDefinition(tvShowProtoDefinition).tvShow;

const tvShowService = {
  getTvshow: (call, callback) => {
    const tv_show = {
      id: call.request.tv_show_id,
      title: 'Example TV Series',
      description: 'This is an example TV series.',
    };
    callback(null, { tv_show });
  },
  searchTvshows: (call, callback) => {
    const tv_shows = [
      { id: '1', title: 'Example TV Series 1', description: 'First example series.' },
      { id: '2', title: 'Example TV Series 2', description: 'Second example series.' },
    ];
    callback(null, { tv_shows });
  },
};

const server = new grpc.Server();
server.addService(tvShowProto.TVShowService.service, tvShowService);
const port = 50052;
server.bindAsync(`0.0.0.0:${port}`, grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) { console.error('Failed:', err); return; }
  console.log(`TV show microservice running on port ${port}`);
});