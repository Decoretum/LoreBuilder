
using System.Globalization;
using System.Linq.Expressions;
using System.Text.RegularExpressions;
using DBContext;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.ObjectPool;
using Npgsql;

namespace Controllers;

[Route("api/AccountController")]
[ApiController]
public class AccountController
{
    private readonly IConfigurationRoot config;
    private readonly AppDbContext context;

    public AccountController(IConfigurationRoot config, AppDbContext context)
    {
        this.config = config;
        this.context = context;
    }

    [HttpGet("RetrieveAccount")]
    async public Task<Account> RetrieveAccount()
    {
        Account acc = new Account();
        acc.username = null;
        var data = await context.Accounts.Where<Account>(a => a.loggedIn == true).SingleOrDefaultAsync<Account>();
        if (data == null)
        {
                Console.WriteLine("No Account has logged in!");
        }
        else acc = data;
        return acc;
    }

    [HttpPost("Login")]
    async public Task<Dictionary<string, Account>> Login([FromBody] LoginDTO dto)
    {
        var hashmap = new Dictionary<string, Account>();
        string result;
        var accountExists = await context.Accounts
            .Where(a => a.username == dto.username.Trim()).SingleOrDefaultAsync() != null;

        var acc = await context.Accounts
            .Where(a => a.username == dto.username.Trim())
            .Where(a => a.password == dto.password)
            .SingleOrDefaultAsync<Account>();

        if (accountExists && acc == null)
        {
            result = $"Invalid Login for account \"{dto.username}\"";
        } else if (!accountExists) {
            result = $"Account \"{dto.username}\" does not exist";
        } else {
            result = "Success";
            context.Entry(acc!).Property(a => a.lastLoggedIn).CurrentValue = DateTime.Now.ToUniversalTime();
            context.Entry(acc!).Property(a => a.loggedIn).CurrentValue = true;
            
            await context.SaveChangesAsync();
        }
        
        hashmap.Add(result, acc);
        return hashmap;
    }

    [HttpPost("Logout")]
    async public Task<Dictionary<string, string>> Logout([FromBody] LoginDTO dto)
    {
        var key = "";
        var stringResult = "";
        var hm = new Dictionary<string, string>();
        var acc = await context.Accounts
            .Where(a => a.username == dto.username)
            .Where(a => a.password == dto.password).SingleAsync();
        if (acc != null)
        {
            context.Entry(acc).Property(a => a.loggedIn).CurrentValue = false;
            key = "Success";
            stringResult = "Account Succesfully Logged Out";
        }
        else
        {
            key = "Fail";
            stringResult = "Logout Failed. Please try again later";
        }
        hm.Add(key, stringResult);
        await context.SaveChangesAsync();
        return hm;
    }

    // Date Properties are converted from string to DateTime
    // DateTime string must be formatted to: { mm/dd/yyyy h:mm AM/PM }
    // DateTime must be registered as UTC in DB, but it can be easily converted back to Local Time
    [HttpPost("Register")]
    async public Task<Dictionary<string, Account>> Register([FromBody] RegisterDTO dto)
    {
        var stringValue = string.Empty;
        var acc = new Account();
        var hashmap = new Dictionary<string, Account>();
        var loggedIn = false;
        var hasError = false;

        // Convert DateTime properties to DateTime
        var dateOfBirth = DateTime.Parse(dto.dateOfBirth, CultureInfo.CreateSpecificCulture("en-US")).ToUniversalTime() + new TimeSpan(0, 0, 0);

        var regexNoWordChar = "^(?!.*_{2})(?:[^ ]* ){0,3}(?!.* {2})([a-zA-Z]{3})[^ ]*$";
        var regexValidPassword = "^(?=.*[a-zA-Z]{4,})(?=(?:.*[0-9]){5,})(?=(?:.*[^a-zA-Z0-9]){4,}).*$";
        var validUsername = Regex.IsMatch(dto.username, regexNoWordChar, RegexOptions.CultureInvariant);
        var validPassword = Regex.IsMatch(dto.password, regexValidPassword, RegexOptions.CultureInvariant);
        var isEmptyString = dto.username.Trim() == string.Empty || dto.password.Trim() == string.Empty;
        var trackNewAccount = context.Accounts.AddAsync(acc);
        bool validDOB()
        {
            int init = DateTime.Today.Year - dateOfBirth.Year;
            int currentMonthNum = DateTime.Today.Month;
            int currentDayNum = DateTime.Today.Day;
            int userDayNum = dateOfBirth.Day;
            int userMonthNum = dateOfBirth.Month;
            if (currentMonthNum == userMonthNum)
            {
                if (currentDayNum < userDayNum) init -= 1; 
            }
            else if (currentMonthNum < userMonthNum) init -= 1;
            return init >= 18;
        }
        if (!validUsername || isEmptyString)
        {
            stringValue = "The username does not follow this app's conventions";
            hasError = true;
        }

        else if (!validPassword)
        {
            stringValue = "The password does not follow this app's conventions";
            hasError = true;
        }

        else if (!validDOB())
        {
            stringValue = "You must be at least 18 or older to create an account";
            hasError = true;
        }

        if (!hasError)
        {
            // Query the Database
            var data = context.Accounts.Where(a => a.username == dto.username).ToList();

            if (data.Count >= 1)
            {
                stringValue = "An account already has this existing username";
            } else {
                stringValue = "Account Successfully Created!";
                acc.username = dto.username;
                acc.password = dto.password;
                acc.dateOfBirth = dateOfBirth;
                acc.dateCreated = DateTime.Now.ToUniversalTime();
                acc.loggedIn = loggedIn;
                await trackNewAccount;
                await context.SaveChangesAsync();
            }
        }
        
        hashmap.Add(stringValue, acc);
        return hashmap;
    }
}

