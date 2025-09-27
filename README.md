# Parking Garage
> Implementation of a Parking Garage Management System that will allow the user
> to check in and check out a vehicle according to demands.

- Backend implemented in C#
- Frontend implemented in Angular v15

- Create the database from [parkingdb.sql](/ParkingGarage/Sql/Db/parkingdb.sql).
- The stored procedures are included in [stored procedures](/ParkingGarage/Sql/StoredProcedures) directory.

## Docker Usage

Build the image:

```
docker build . -t pg
```

Run the container:

```
docker run --name pg -p 7001:80 --restart=always -d pg
```

The server will be available at http://localhost:7001
