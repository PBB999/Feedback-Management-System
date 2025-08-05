<?php

namespace App\Imports;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use App\Models\Faculty;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class FacultyImport implements ToCollection
{
    /**
    * @param Collection $collection
    */
    public function collection(Collection $rows)
    {
            $existingfaculty = DB::table('users')
            ->where('fname', $row["Name"])
            ->where('type', 1)
            ->first();
        
            $faculty = faculty::create([
                'fname' => $row["Name"],
                'fdepart'=> $row["Department"],
                'fmail'=> $row["Email"],
                'type'    =>1,
            ]);
        
            $existingfaculty = DB::table('users')
            ->where('name', $row["Name"])
            ->where('is_approved', 1)
            ->first();
        

            $user=User::create([
                'name' => 'teacher',
                'email'=> $faculty->fmail,
                'password' => Hash::make('123456'),
                 'is_approved' => 1,
                
            ]);
            $role = Role::findByName('teacher'); // Replace 'role_name' with the name of the existing role
            $user->assignRole($role);
        

    }
}
