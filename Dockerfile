FROM node:26-alpine AS builder

LABEL authors="evokerking1"

COPY . .

RUN ["npm", "ci"]

RUN ["npm", "run", "build"]

