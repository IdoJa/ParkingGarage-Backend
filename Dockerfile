FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src
COPY ["ParkingGarage/ParkingGarage.csproj", "ParkingGarage/"]
RUN dotnet restore "ParkingGarage/ParkingGarage.csproj"
COPY . .
WORKDIR "/src/ParkingGarage"
ENV CONFIGURATION=Debug
RUN dotnet build "ParkingGarage.csproj" -c $CONFIGURATION -o /app/build

FROM build AS publish
RUN dotnet publish "ParkingGarage.csproj" -c $CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS final
WORKDIR /app
ENV ASPNETCORE_URLS=http://*:80
EXPOSE 80
COPY --from=publish /app/publish .
# Install ICU and Kerberos
ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false
RUN apk add -y --no-cache icu-libs krb5-libs
ENV LANG=en_US.UTF-8
ENTRYPOINT ["dotnet", "ParkingGarage.dll"]
