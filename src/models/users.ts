import { sequelize } from '../db';
import { DataTypes } from 'sequelize';

export const Users = sequelize.define("Users", {

    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username:{
        type: DataTypes.TEXT,
        allowNull: false
    },
    password:{
        type: DataTypes.TEXT,
        allowNull: false
    },
    category:{
        type: DataTypes.TEXT,
        allowNull: false
    },
    two_factor_secret: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    two_factor_enable: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    company: {
        type: DataTypes.TEXT,
        allowNull: true
    }

},{
    tableName: "Users",
    timestamps: false
});
