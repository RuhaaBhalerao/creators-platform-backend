# API Testing Script for Creator's Platform

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Creator's Platform - API Testing" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

$baseURL = "http://localhost:5000/api/users"

# Test 1: Register a user
Write-Host "1. Testing POST /api/users/register (Register User 1)" -ForegroundColor Yellow
$user1 = @{
    name = "John Doe"
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $response1 = Invoke-RestMethod -Uri "$baseURL/register" -Method Post -Body $user1 -ContentType "application/json"
    Write-Host "✓ User 1 Registered Successfully" -ForegroundColor Green
    Write-Host ($response1 | ConvertTo-Json -Depth 2)
    $userId1 = $response1.data._id
    Write-Host "User 1 ID: $userId1" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Error registering user 1: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 2: Register another user
Write-Host "2. Testing POST /api/users/register (Register User 2)" -ForegroundColor Yellow
$user2 = @{
    name = "Jane Smith"
    email = "jane@example.com"
    password = "pass456789"
} | ConvertTo-Json

try {
    $response2 = Invoke-RestMethod -Uri "$baseURL/register" -Method Post -Body $user2 -ContentType "application/json"
    Write-Host "✓ User 2 Registered Successfully" -ForegroundColor Green
    Write-Host ($response2 | ConvertTo-Json -Depth 2)
    $userId2 = $response2.data._id
    Write-Host "User 2 ID: $userId2" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Error registering user 2: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 3: Get all users
Write-Host "3. Testing GET /api/users (Get All Users)" -ForegroundColor Yellow
try {
    $response3 = Invoke-RestMethod -Uri "$baseURL" -Method Get -ContentType "application/json"
    Write-Host "✓ Retrieved All Users Successfully" -ForegroundColor Green
    Write-Host "Total Users: $($response3.count)" -ForegroundColor Cyan
    Write-Host ($response3 | ConvertTo-Json -Depth 3)
} catch {
    Write-Host "✗ Error retrieving users: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 4: Get user by ID
if ($userId1) {
    Write-Host "4. Testing GET /api/users/:id (Get User by ID)" -ForegroundColor Yellow
    try {
        $response4 = Invoke-RestMethod -Uri "$baseURL/$userId1" -Method Get -ContentType "application/json"
        Write-Host "✓ Retrieved User by ID Successfully" -ForegroundColor Green
        Write-Host ($response4 | ConvertTo-Json -Depth 2)
    } catch {
        Write-Host "✗ Error retrieving user by ID: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""

    # Test 5: Update user
    Write-Host "5. Testing PUT /api/users/:id (Update User)" -ForegroundColor Yellow
    $updateData = @{
        name = "John Updated"
        email = "john.updated@example.com"
    } | ConvertTo-Json

    try {
        $response5 = Invoke-RestMethod -Uri "$baseURL/$userId1" -Method Put -Body $updateData -ContentType "application/json"
        Write-Host "✓ User Updated Successfully" -ForegroundColor Green
        Write-Host ($response5 | ConvertTo-Json -Depth 2)
    } catch {
        Write-Host "✗ Error updating user: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""

    # Test 6: Delete user
    Write-Host "6. Testing DELETE /api/users/:id (Delete User)" -ForegroundColor Yellow
    try {
        $response6 = Invoke-RestMethod -Uri "$baseURL/$userId1" -Method Delete -ContentType "application/json"
        Write-Host "✓ User Deleted Successfully" -ForegroundColor Green
        Write-Host ($response6 | ConvertTo-Json -Depth 2)
    } catch {
        Write-Host "✗ Error deleting user: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""
}

# Test 7: Error handling - Duplicate email
Write-Host "7. Testing Error Handling (Duplicate Email)" -ForegroundColor Yellow
$duplicateUser = @{
    name = "Jane Duplicate"
    email = "jane@example.com"
    password = "password789"
} | ConvertTo-Json

try {
    $response7 = Invoke-RestMethod -Uri "$baseURL/register" -Method Post -Body $duplicateUser -ContentType "application/json"
    Write-Host ($response7 | ConvertTo-Json -Depth 2)
} catch {
    Write-Host "✓ Correctly rejected duplicate email" -ForegroundColor Green
    Write-Host "Error Response: $($_.Exception.Response.StatusCode)" -ForegroundColor Cyan
}
Write-Host ""

# Test 8: Error handling - Invalid ID
Write-Host "8. Testing Error Handling (Invalid User ID)" -ForegroundColor Yellow
try {
    $response8 = Invoke-RestMethod -Uri "$baseURL/invalid-id-123" -Method Get -ContentType "application/json"
    Write-Host ($response8 | ConvertTo-Json -Depth 2)
} catch {
    Write-Host "✓ Correctly rejected invalid ID" -ForegroundColor Green
    Write-Host "Error Response: $($_.Exception.Response.StatusCode)" -ForegroundColor Cyan
}
Write-Host ""

# Test 9: Error handling - Missing required fields
Write-Host "9. Testing Error Handling (Missing Required Fields)" -ForegroundColor Yellow
$incompleteUser = @{
    name = "No Email User"
} | ConvertTo-Json

try {
    $response9 = Invoke-RestMethod -Uri "$baseURL/register" -Method Post -Body $incompleteUser -ContentType "application/json"
    Write-Host ($response9 | ConvertTo-Json -Depth 2)
} catch {
    Write-Host "✓ Correctly rejected missing required fields" -ForegroundColor Green
    Write-Host "Error Response: $($_.Exception.Response.StatusCode)" -ForegroundColor Cyan
}
Write-Host ""

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "API Testing Complete!" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
