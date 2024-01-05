<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Students;
use App\Models\Question;
use App\Models\TheoryResponse;
use App\Models\PracticalResponse;

class ApiController extends Controller
{
    public function studentLogin(Request $request)
    {
        $request->validate([
            'prn' => 'required',
            'dob' => 'required',
        ]);

        $credentials = $request->only('prn', 'dob');
        $student = Students::where('sprn', $credentials['prn'])
            ->where('sdob', $credentials['dob'])
            ->first();

        if (!$student) {
            return response()->json(['error' => 'Unauthorized'], 401);
        } else {
            return response()->json(['authenticated' => $student]);
        }
    }

    public function responseWithAllQuestion(Request $request)
    {
        $request->validate([
            'prn' => 'required',
            'dob' => 'required',
        ]);

        $credentials = $request->only('prn', 'dob');
        $student = Students::where('sprn', $credentials['prn'])
            ->where('sdob', $credentials['dob'])
            ->first();

        if (!$student) {
            return response()->json(['error' => 'Student not found'], 404);
        } else {
            $practicalQuestions = Question::where('type', 1)->get();
            $theoryQuestions = Question::where('type', 0)->get();

            return response()->json([
                'student' => $student,
                'practical_questions' => $practicalQuestions,
                'theory_questions' => $theoryQuestions,
            ], 200);
        }
    }

    public function storeResponse(Request $request)
    {
        $data = $request->validate([
            'prn' => 'required',
            'roll' => 'required',
            'name' => 'nullable',
            'sem' => 'nullable',
            'department_name' => 'nullable',
            'class' => 'nullable',
            'div' => 'nullable',
            'subject' => 'nullable',
            'sub_teacher' => 'nullable',
            'Q1' => 'nullable',
            'Q2' => 'nullable',
            'Q3' => 'nullable',
            'Q4' => 'nullable',
            'Q5' => 'nullable',
            'Q6' => 'nullable',
            'Q7' => 'nullable',
            'Q8' => 'nullable',
            'Q9' => 'nullable',
            'Q10' => 'nullable',
            'feedback_count' => 'nullable',
            'type' => 'required', // Assuming this attribute specifies type (0 for theory, 1 for practical)
        ]);

        if ($data['type'] == 0) {
            $theoryResponse = new TheoryResponse($data);
            $theoryResponse->save();
        } elseif ($data['type'] == 1) {
            $practicalResponse = new PracticalResponse($data);
            $practicalResponse->save();
        }

        return response()->json(['message' => 'Response stored successfully'], 200);
    }


    protected function respondWithToken($token)
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth()->factory()->getTTL() * 60 // Token expiry time in seconds
        ]);
    }
}
