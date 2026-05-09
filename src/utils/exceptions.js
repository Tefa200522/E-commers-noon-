

export class NotFoundUrlException extends Error {
    constructor(){
        super('Url is not found',{cause: 404})
    }
}

export class NotFoundCategoryException extends Error {
    constructor(){
        super("most req Category ")
    }
}

export class NotFoundCategoryId extends Error {
    constructor(){
        super("id is not found ")
    }
}

export class NotFoundBrandException extends Error {
    constructor(){
        super("most req Brand ")
    }
}

export class NotFoundBrandId extends Error {
    constructor(){
        super("id is not found ")
    }
}

export class NotFoundProductException extends Error {
    constructor(){
        super("most req Product ")
    }
}

export class NotFoundProductId extends Error {
    constructor(){
        super("id is not found")
    }
}

export class NotFoundDocument extends Error {
    constructor(){
        super("id is not found")
    }
}

export class NotFoundImage extends Error {
    constructor(){
        super("only image allowed")
    }
}

export class NotFoundUser extends Error {
    constructor(){
        super("id is not found")
    }
}

export class NotFoundEmailException extends Error {
    constructor(){
        super ("in valid email excption",{status: 401})
    }
}

export class InvalidCredentialsException extends Error{
    constructor(){
        super('Invalid credentials',{cause:401});
    }
}


export class InvalidTokenException extends Error {
    constructor(message = 'Invalid token, please send it!') {
        super(message);
        this.status = 401;
    }
}

export class NotFoundException extends Error {
    constructor(name = 'Url') {
        super('not found' + name, { cause: 404});
    }
}

export class InvalidOtpException extends Error{
    constructor(){
        super ('In-valid OTP',{cause:409})
    }
}



export class OTPExpiredException extends Error {
    constructor() {
        super('Otp Expired');
        this.name = 'OTPExpiredException';
        this.statusCode = 409;
    }
}


export class NotConfirmedEmail extends Error{
    constructor(){
        super ('Not-Confirmed-Email-OTP',{cause:409})
    }
}

export class UserLoginAgain extends Error{
    constructor(){
        super ('login again please',{cause:409})
    }
}


export class NotFoundReview extends Error {
    constructor(){
        super("review is not found ")
    }
}

export class NotFoundUserLogin extends Error {
    constructor(){
        super("user Unauthorized ")
    }
}